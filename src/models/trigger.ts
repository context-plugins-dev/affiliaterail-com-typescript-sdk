import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Trigger = {
  NewPayment: "new_payment",
  NewSignup: "new_signup",
} as const;
export type Trigger = (typeof Trigger)[keyof typeof Trigger] | (string & {});

export const triggerSchema: EnumSchema<Trigger> = s.enumOf<Trigger>(Trigger);
