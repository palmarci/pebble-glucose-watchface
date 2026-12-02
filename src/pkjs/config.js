// Settings schema for Clay (https://github.com/pebble/clay), rendered as the watchapp's
// "Settings" page in the Pebble mobile app. Values are sent to the watchapp as AppMessage on
// save (see index.js); main.c relays the alert-popup fields on to the firmware's alert filter.
module.exports = [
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
    "defaultValue": "Clock"
  },
  {
    "type": "select",
    "messageKey": "TimeFormat",
    "label": "Time",
    "description": "How the time is written.",
    "defaultValue": 0,
    "options": [
      { "label": "Follow the watch setting", "value": 0 },
      { "label": "24-hour (13:05)", "value": 1 },
      { "label": "12-hour with AM/PM (1:05 PM)", "value": 2 }
    ]
  },
  {
    "type": "select",
    "messageKey": "DateFormat",
    "label": "Date",
    "description": "How the date is written.",
    "defaultValue": 0,
    "options": [
      { "label": "Wed 02", "value": 0 },
      { "label": "Wednesday, 02", "value": 1 },
      { "label": "02 Dec", "value": 2 },
      { "label": "2026-12-02", "value": 3 },
      { "label": "Hidden", "value": 4 }
    ]
  },
  {
    "type": "toggle",
    "messageKey": "ShowWeek",
    "label": "Calendar week",
    "description": "The week number after the date (W49). The long weekday format has no room for it.",
    "defaultValue": true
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
      "Leave the server empty to keep it off. These two fields stay on this phone: they are " +
      "not sent to the watch."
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
    "type": "submit",
    "defaultValue": "Save"
  }
];
