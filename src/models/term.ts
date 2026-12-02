import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Term = {
  Net15: "net_15",
  Net30: "net_30",
  Net60: "net_60",
} as const;
export type Term = (typeof Term)[keyof typeof Term] | (string & {});

export const termSchema: EnumSchema<Term> = s.enumOf<Term>(Term);
