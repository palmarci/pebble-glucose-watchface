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
    "defaultValue": "Hypo band"
  },
  {
    "type": "text",
    "defaultValue": "The TREAT band under the graph, from the on-watch hypo model. The model and its pop-up alert are switched in the MiniMed app on the watch."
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
