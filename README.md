# Phase.WBSps.ca

The **phase** meter of the Ward-Beck XTM: stereo phase correlation, -1 … +1, from smoothed L², R² and L·R products (+1 when there is no signal).

## Layout

| | |
|---|---|
| `web/` | the GUI: `phase-meter.ts` (the console's VU reprinted −1 … +1), `mxl-phase.ts` and `mxl-lissajous.ts` (the MXL housings), the phase LED row (`skins/wbs/phase-leds.ts`, painted by `runtime/phase-leds.ts`), the McCurdy phase window (`skins/mccurdy/phase-window.ts`), `phase.css`; and `dsp/phase-correlation.ts`, the JavaScript correlation when the WASM is not loaded |
| `assembly/` | AssemblyScript, compiled with the rest of the meter DSP into one WebAssembly module (`public/meter-dsp.wasm`) by [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) (`npm run build:wasm`), where this repo is mounted as `Phase.WBSps.ca/`. One function per file. |

The engine's shared parts (buffers, sample rate, calibration, `processBlock`) stay in the XTM's `assembly/core/`.

The Tap's own per-flow correlation (`/api/mxl/rings`, `phase`) is computed inside its MXL ring meter (`apps/mxl`), in the same pass as the levels, so it stays there.

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
