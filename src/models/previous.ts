import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Previous = {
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
export type Previous = (typeof Previous)[keyof typeof Previous] | (string & {});

export const previousSchema: EnumSchema<Previous> = s.enumOf<Previous>(Previous);
