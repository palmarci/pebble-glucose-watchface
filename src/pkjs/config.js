// Settings schema for Clay (https://github.com/pebble/clay), rendered as the watchapp's
// "Settings" page in the Pebble mobile app. Values are sent to the watchapp as AppMessage on
// save (see index.js); main.c relays the alert-popup fields on to the firmware's alert filter.
module.exports = [
  {
    "type": "heading",
    "defaultValue": "Pump alert popups"
  },
  {
    "type": "text",
    "defaultValue": "Which pump alarms/alerts should vibrate and pop up on the watch. The pump " +
      "itself still alarms regardless of what's picked here -- this only controls the watch popup."
  },
  {
    "type": "toggle",
    "messageKey": "AlertsLow",
    "label": "Low BG alerts",
    "description": "Predicted low, low, and severe low glucose alerts.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "AlertsOther",
    "label": "Other pump alerts",
    "description": "Everything else: reservoir, battery, sensor, SmartGuard, calibration, etc.",
    "defaultValue": false
  },
  {
    "type": "heading",
    "defaultValue": "IOB display"
  },
  {
    "type": "toggle",
    "messageKey": "IobIncludeBasal",
    "label": "Include basal",
    "description": "Off (default): the IOB number matches what the pump itself shows -- bolus insulin only. " +
      "On: adds the basal insulin the prediction model also tracks, for a fuller total the pump's own display doesn't include.",
    "defaultValue": false
  },
  {
    "type": "heading",
    "defaultValue": "Graph"
  },
  {
    "type": "slider",
    "messageKey": "GraphHours",
    "label": "Graph length (hours)",
    "description": "How much BG history the graph shows.",
    "min": 1,
    "max": 6,
    "step": 1,
    "defaultValue": 2
  },
  {
    "type": "slider",
    "messageKey": "StaleMinutes",
    "label": "Stale after (minutes)",
    "description": "How long without a new reading before the BG/IOB numbers blank out.",
    "min": 10,
    "max": 60,
    "step": 5,
    "defaultValue": 15
  },
  {
    "type": "heading",
    "defaultValue": "Hypo alert"
  },
  {
    "type": "text",
    "defaultValue": "The on-watch model that scores a falling BG from 6.0 mmol/L down and says TREAT when a low is likely coming."
  },
  {
    "type": "slider",
    "messageKey": "HypoTreatThreshold",
    "label": "TREAT threshold (%)",
    "description": "Lower catches more real lows but flags more false alarms; higher is the " +
      "opposite. 32% is the model's own validated cutoff -- change it only if you have a reason to.",
    "min": 10,
    "max": 90,
    "step": 1,
    "defaultValue": 32
  },
  {
    "type": "toggle",
    "messageKey": "HypoAlert",
    "label": "Alert on TREAT",
    "description": "Pop up a notification, with vibration, when the hypo model says to treat: its treat score, low chance, lowest BG in the next hour and the current BG. Off: the TREAT band only.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "HypoDndBypass",
    "label": "Ring through Quiet Time",
    "description": "Let the TREAT alert above through Quiet Time/Do Not Disturb -- vibrate and show even if " +
      "notifications are muted or hidden overnight. Off if you'd rather not be woken for it.",
    "defaultValue": true
  },
  {
    "type": "heading",
    "defaultValue": "Features"
  },
  {
    "type": "text",
    "defaultValue": "Turn a feature off to hide it and stop asking the phone for its data."
  },
  {
    "type": "toggle",
    "messageKey": "ShowMeals",
    "label": "Meals",
    "description": "The fork icon and carb count on the graph.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "ShowBgEntries",
    "label": "Fingerstick BGs",
    "description": "A drop on the graph for each blood glucose entered on the pump.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "ShowHypo",
    "label": "Hypo model",
    "description": "Run the model at all: the TREAT band below the graph and the alert above. Off skips it on the watch entirely.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "ShowPrediction",
    "label": "Forecast line",
    "description": "The dotted projection past the latest reading.",
    "defaultValue": true
  },
  {
    "type": "toggle",
    "messageKey": "ShowTrend",
    "label": "Trend arrow",
    "description": "The rising/falling arrow row.",
    "defaultValue": true
  },
  {
    "type": "heading",
    "defaultValue": "History export"
  },
  {
    "type": "text",
    "defaultValue": "Sends the pump's raw history records to your own server (minimed-history-api). " +
      "Leave the server empty to keep it off. The records are read from the pump by the watch; " +
      "this phone only passes them on."
  },
  {
    "type": "input",
    "messageKey": "ExportUrl",
    "label": "Server address",
    "description": "For example https://history.example.com:8443",
    "defaultValue": "",
    "attributes": { "type": "url", "autocapitalize": "off", "autocorrect": "off" }
  },
  {
    "type": "input",
    "messageKey": "ExportToken",
    "label": "Token",
    "defaultValue": "",
    "attributes": { "type": "password", "autocapitalize": "off", "autocorrect": "off" }
  },
  {
    "type": "input",
    "messageKey": "ExportDevice",
    "label": "Pump serial number",
    "defaultValue": "",
    "attributes": { "autocapitalize": "characters", "autocorrect": "off" }
  },
  {
    "type": "input",
    "messageKey": "ExportTimezone",
    "label": "Time zone",
    "description": "The pump's clock has no time zone. Name from the IANA list.",
    "defaultValue": "Europe/Budapest",
    "attributes": { "autocapitalize": "off", "autocorrect": "off" }
  },
  {
    "type": "submit",
    "defaultValue": "Save"
  }
];
