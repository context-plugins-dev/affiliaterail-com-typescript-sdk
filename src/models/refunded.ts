import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Refunded = {
  True: "true",
  False: "false",
} as const;
export type Refunded = (typeof Refunded)[keyof typeof Refunded] | (string & {});

export const refundedSchema: EnumSchema<Refunded> = s.enumOf<Refunded>(Refunded);
