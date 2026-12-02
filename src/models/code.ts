import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Code = {
  NoPartnerAttributed: "no_partner_attributed",
  NoCommissionFromRules: "no_commission_from_rules",
  FixedRateCurrencyMismatch: "fixed_rate_currency_mismatch",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
