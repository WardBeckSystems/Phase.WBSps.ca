/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
import { PHASE_SMOOTHING_TAU_S } from "./constants";
import { phaseAlpha } from "./state";

// One-pole smoothing coefficient for the correlation integrators at sample period dt.
// @ts-ignore: decorator
@inline
export function setPhaseSmoothing(dt: f64): void {
  phaseAlpha = 1.0 - Math.exp(-dt / PHASE_SMOOTHING_TAU_S);
}
