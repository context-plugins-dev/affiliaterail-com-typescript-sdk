import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindDuration = {
  Lifetime: "lifetime",
  Months: "months",
  FirstPayment: "first_payment",
} as const;
export type KindDuration = (typeof KindDuration)[keyof typeof KindDuration] | (string & {});

export const kindDurationSchema: EnumSchema<KindDuration> = s.enumOf<KindDuration>(KindDuration);
