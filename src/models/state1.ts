import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const State1 = {
  Queued: "queued",
  Running: "running",
  Done: "done",
  Failed: "failed",
  StoppedAtCeiling: "stopped_at_ceiling",
} as const;
export type State1 = (typeof State1)[keyof typeof State1] | (string & {});

export const state1Schema: EnumSchema<State1> = s.enumOf<State1>(State1);
