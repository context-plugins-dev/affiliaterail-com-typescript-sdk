import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeFinderDealRate = {
  Percent: "percent",
  Fixed: "fixed",
} as const;
export type TypeFinderDealRate = (typeof TypeFinderDealRate)[keyof typeof TypeFinderDealRate] | (string & {});

export const typeFinderDealRateSchema: EnumSchema<TypeFinderDealRate> =
  s.enumOf<TypeFinderDealRate>(TypeFinderDealRate);
