import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateFinderSearch = {
  Queued: "queued",
  Running: "running",
  Done: "done",
  Failed: "failed",
  StoppedAtCeiling: "stopped_at_ceiling",
} as const;
export type StateFinderSearch = (typeof StateFinderSearch)[keyof typeof StateFinderSearch] | (string & {});

export const stateFinderSearchSchema: EnumSchema<StateFinderSearch> =
  s.enumOf<StateFinderSearch>(StateFinderSearch);
