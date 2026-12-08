# Phase.WBSps.ca

The **phase** meter of the Ward-Beck XTM: stereo phase correlation, -1 … +1, from smoothed L², R² and L·R products (+1 when there is no signal).

## Layout

| | |
|---|---|
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `Phase.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

Copyright (c) 2026 Ward-Beck Systems (Ward-Beck.com - Ward-Beck.ca). All rights reserved.
Copyright (c) 2016 Tony Kuzub. All rights reserved.
