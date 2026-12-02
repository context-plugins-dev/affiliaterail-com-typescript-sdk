import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `boost` ranks target countries higher; `hide` leaves known other countries out of Discover */
export const Strictness = {
  Boost: "boost",
  Hide: "hide",
} as const;
export type Strictness = (typeof Strictness)[keyof typeof Strictness] | (string & {});

export const strictnessSchema: EnumSchema<Strictness> = s.enumOf<Strictness>(Strictness);
