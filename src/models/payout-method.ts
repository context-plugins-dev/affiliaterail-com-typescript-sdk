import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PayoutMethod = {
  Paypal: "paypal",
  Wise: "wise",
  BankTransfer: "bank_transfer",
  Wire: "wire",
  Crypto: "crypto",
  Payoneer: "payoneer",
} as const;
export type PayoutMethod = (typeof PayoutMethod)[keyof typeof PayoutMethod] | (string & {});

export const payoutMethodSchema: EnumSchema<PayoutMethod> = s.enumOf<PayoutMethod>(PayoutMethod);
