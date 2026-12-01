// History export: passes the pump's raw history records on to the history server.
//
// The firmware reads the pump's log after the server's newest sequence number and sends each
// batch to this script as an AppMessage (key 1009, the number of KEY_EXPORT_BATCH in
// protocol.h; a key that is not in package.json arrives under its number). This script posts the
// batch to the server and sends the server's newest sequence number back (ExportCursor), which
// the watchface hands to the firmware. Nothing is kept here: the server's cursor is the state, and
// a batch that gets no answer is sent by the firmware again.
//
// Batch layout, from protocol.h: [version u8 = 1][count u8][pump clock u32 LE, seconds since
// 2000-01-01, 0 if unknown][UTC u32 LE], then count x [length u8][record].

var BATCH_KEY = '1009';
var HTTP_TIMEOUT_MS = 20000;
var CURSOR_REFRESH_MS = 10 * 60 * 1000;
var CURSOR_RETRIES = 3;

var IDLE_AFTER_MS = 3 * 60 * 1000; // no batch for this long: the server has everything
var STATE_IDLE = 0;
var STATE_SYNCING = 1;
var STATE_ERROR = 2;

var busy = false;
var syncState = STATE_IDLE;
var idleTimer = null;

// Clay sends every setting of its page to the watch when the page is saved, under the numbers of
// the message keys. The export settings are for this script only, so they are taken out of that
// message (the token in particular). The names are listed too, for a message sent by name.
var messageKeys = require('message_keys');
var PHONE_ONLY_KEYS = ['ExportUrl', 'ExportToken'].reduce(function (keys, name) {
  keys.push(name);
  if (messageKeys[name] !== undefined) {
    keys.push(String(messageKeys[name]));
  }
  return keys;
}, []);
var sendAppMessage = Pebble.sendAppMessage;
Pebble.sendAppMessage = function (message, onAck, onNack) {
  var kept = {};
  var dropped = 0;
  Object.keys(message || {}).forEach(function (key) {
    if (PHONE_ONLY_KEYS.indexOf(key) === -1) {
      kept[key] = message[key];
    } else {
      dropped++;
    }
  });
  if (dropped > 0 && Object.keys(kept).length === 0) {
    return;
  }
  return sendAppMessage.call(Pebble, dropped > 0 ? kept : message, onAck, onNack);
};

function settings() {
  try {
    return JSON.parse(localStorage.getItem('clay-settings')) || {};
  } catch (e) {
    return {};
  }
}

function config() {
  var s = settings();
  var url = String(s.ExportUrl || '').replace(/\/+$/, '');
  var token = String(s.ExportToken || '');
  if (!url || !token) {
    return null;
  }
  return { url: url, token: token };
}

// The phone's time zone, if its JavaScript can tell. The server needs it only for the daylight
// saving changes inside a long stretch of history; without it the offset of the anchor is used.
function phoneZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch (e) {
    return undefined;
  }
}

function request(cfg, method, path, body, done) {
  var xhr = new XMLHttpRequest();
  xhr.open(method, cfg.url + path);
  xhr.timeout = HTTP_TIMEOUT_MS;
  xhr.setRequestHeader('Authorization', 'Bearer ' + cfg.token);
  if (body) {
    xhr.setRequestHeader('Content-Type', 'application/json');
  }
  xhr.onload = function () {
    var json = null;
    try {
      json = JSON.parse(xhr.responseText);
    } catch (e) {}
    done(xhr.status, json);
  };
  xhr.onerror = function () { done(0, null); };
  xhr.ontimeout = function () { done(0, null); };
  xhr.send(body ? JSON.stringify(body) : null);
}

// The watchface can fail to ACK this message (the firmware's loopback owns its session), so a
// failure here does not mean it did not arrive. Sending the cursor again does no harm.
function sendCursor(seq, attempt) {
  attempt = attempt || 0;
  Pebble.sendAppMessage({ ExportCursor: seq }, function () {}, function () {
    if (attempt + 1 < CURSOR_RETRIES) {
      setTimeout(function () { sendCursor(seq, attempt + 1); }, 2000);
    }
  });
}

// The sync icon of the watchface. Sent when the state changes, and again with `again` (so a
// watchface that started later learns it). A lost message is sent once more.
function setSyncState(state, again) {
  if (state === syncState && !again) {
    return;
  }
  syncState = state;
  Pebble.sendAppMessage({ ExportState: state }, function () {}, function () {
    setTimeout(function () { Pebble.sendAppMessage({ ExportState: syncState }); }, 2000);
  });
}

function syncing() {
  setSyncState(STATE_SYNCING);
  clearTimeout(idleTimer);
  idleTimer = setTimeout(function () { setSyncState(STATE_IDLE); }, IDLE_AFTER_MS);
}

function failed() {
  clearTimeout(idleTimer);
  setSyncState(STATE_ERROR);
}

function fetchCursor() {
  var cfg = config();
  if (!cfg || busy) {
    return;
  }
  busy = true;
  request(cfg, 'GET', '/v1/cursor', null,
    function (status, json) {
      busy = false;
      if (status === 200 && json) {
        sendCursor(json.last_seq || 0);
        if (syncState === STATE_ERROR) {
          setSyncState(STATE_IDLE); // the server answers again; a batch will show it syncing
        } else {
          setSyncState(syncState, true);
        }
      } else {
        console.log('export: cursor failed, status ' + status);
        failed();
      }
    });
}

function u32(bytes, at) {
  return (bytes[at] | (bytes[at + 1] << 8) | (bytes[at + 2] << 16) | (bytes[at + 3] << 24)) >>> 0;
}

function hex(bytes, from, to) {
  var out = '';
  for (var i = from; i < to; i++) {
    out += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
  }
  return out;
}

// The pump clock as a plain date and time, with no zone, as the server expects it.
function pumpLocal(pumpSecs) {
  return new Date(Date.UTC(2000, 0, 1) + pumpSecs * 1000).toISOString().slice(0, 19);
}

function parseBatch(bytes) {
  if (!bytes || bytes.length < 10 || bytes[0] !== 1) {
    return null;
  }
  var records = [];
  var at = 10;
  for (var i = 0; i < bytes[1]; i++) {
    var len = bytes[at];
    if (at + 1 + len > bytes.length) {
      return null;
    }
    records.push({ r: hex(bytes, at + 1, at + 1 + len) });
    at += 1 + len;
  }
  return { pumpSecs: u32(bytes, 2), utc: u32(bytes, 6), records: records };
}

function handleBatch(bytes) {
  var cfg = config();
  var batch = parseBatch(bytes);
  if (!cfg || !batch || busy) {
    return; // the firmware sends the batch again
  }
  var body = { v: 1, source: 'watch', records: batch.records };
  if (batch.pumpSecs && batch.utc) {
    body.anchor = { pump_local: pumpLocal(batch.pumpSecs), utc: batch.utc, tz: phoneZone() };
  }
  busy = true;
  request(cfg, 'POST', '/v1/ingest/history', body, function (status, json) {
    busy = false;
    if (status === 200 && json && json.last_seq !== null && json.last_seq !== undefined) {
      sendCursor(json.last_seq);
      syncing();
    } else {
      console.log('export: post failed, status ' + status);
      failed();
    }
  });
}

Pebble.addEventListener('ready', function () {
  fetchCursor();
  setInterval(fetchCursor, CURSOR_REFRESH_MS);
});

Pebble.addEventListener('appmessage', function (e) {
  var batch = e && e.payload && e.payload[BATCH_KEY];
  if (batch) {
    handleBatch(batch);
  }
});

// A saved setting can turn the export on: ask for the cursor again.
Pebble.addEventListener('webviewclosed', function () {
  setTimeout(fetchCursor, 1500);
});
