import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `previous_period` (the default) returns the preceding window and the delta in the same response
 */
export const Compare = {
  PreviousPeriod: "previous_period",
  None: "none",
} as const;
export type Compare = (typeof Compare)[keyof typeof Compare] | (string & {});

export const compareSchema: EnumSchema<Compare> = s.enumOf<Compare>(Compare);
