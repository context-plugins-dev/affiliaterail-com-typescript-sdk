import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `activated` can't be set by hand: agree the terms and add them to AffiliateRail in the app. */
export const Stage7 = {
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
export type Stage7 = (typeof Stage7)[keyof typeof Stage7] | (string & {});

export const stage7Schema: EnumSchema<Stage7> = s.enumOf<Stage7>(Stage7);
