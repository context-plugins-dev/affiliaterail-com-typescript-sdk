import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only this stage's lanes */
export const Stage12 = {
  Saved: "saved",
  Contacting: "contacting",
  Replied: "replied",
  Negotiating: "negotiating",
  Onboarding: "onboarding",
  Activated: "activated",
  NoReply: "no_reply",
  Declined: "declined",
  OnHold: "on_hold",
} as const;
export type Stage12 = (typeof Stage12)[keyof typeof Stage12] | (string & {});

export const stage12Schema: EnumSchema<Stage12> = s.enumOf<Stage12>(Stage12);
