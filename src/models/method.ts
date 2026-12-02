import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Method = {
  Paypal: "paypal",
  Wise: "wise",
  BankTransfer: "bank_transfer",
  Wire: "wire",
  Crypto: "crypto",
  Payoneer: "payoneer",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
