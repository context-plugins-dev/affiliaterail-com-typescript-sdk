import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BillingType = {
  OneTime: "one_time",
  Subscription: "subscription",
} as const;
export type BillingType = (typeof BillingType)[keyof typeof BillingType] | (string & {});

export const billingTypeSchema: EnumSchema<BillingType> = s.enumOf<BillingType>(BillingType);
