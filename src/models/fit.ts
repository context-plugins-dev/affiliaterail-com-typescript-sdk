import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Fit = {
  Strong: "strong",
  Good: "good",
  Possible: "possible",
  Weak: "weak",
} as const;
export type Fit = (typeof Fit)[keyof typeof Fit] | (string & {});

export const fitSchema: EnumSchema<Fit> = s.enumOf<Fit>(Fit);
