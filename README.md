# Marci's Glucose Watchface

[Get it on Pebble Appstore](https://apps.repebble.com/b785c22984c843299e95bba0)

This is my blood glucose watchface. It can work with any glucose data source.

<img width="720" height="320" alt="Image" src="https://github.com/user-attachments/assets/096b87a2-90ee-45ba-b960-69c5d54e950f" />

## Data source

This watchface uses the generic [Pebble Glucose Protocol](https://github.com/mortenfyhn/pebble-glucose-protocol). The data comes from the watch's own firmware, which reads the MiniMed pump directly: [OpenMinimed PebbleOS](https://github.com/OpenMinimed/PebbleOS/tree/dev/v4.47.3). No phone app is needed for the glucose data.

## Development

Can run in emulator with test data, see the [`justfile`](justfile).
