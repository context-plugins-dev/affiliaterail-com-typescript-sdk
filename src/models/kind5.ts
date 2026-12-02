import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind5 = {
  Lifetime: "lifetime",
  Months: "months",
  FirstPayment: "first_payment",
} as const;
export type Kind5 = (typeof Kind5)[keyof typeof Kind5] | (string & {});

export const kind5Schema: EnumSchema<Kind5> = s.enumOf<Kind5>(Kind5);
