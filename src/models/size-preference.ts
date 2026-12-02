import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SizePreference = {
  Any: "any",
  Small: "small",
  Medium: "medium",
  Large: "large",
} as const;
export type SizePreference = (typeof SizePreference)[keyof typeof SizePreference] | (string & {});

export const sizePreferenceSchema: EnumSchema<SizePreference> = s.enumOf<SizePreference>(SizePreference);
