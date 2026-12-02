import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PayoutTerm = {
  Net15: "net_15",
  Net30: "net_30",
  Net60: "net_60",
} as const;
export type PayoutTerm = (typeof PayoutTerm)[keyof typeof PayoutTerm] | (string & {});

export const payoutTermSchema: EnumSchema<PayoutTerm> = s.enumOf<PayoutTerm>(PayoutTerm);
