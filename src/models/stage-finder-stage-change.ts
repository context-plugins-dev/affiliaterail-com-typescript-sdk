import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `activated` can't be set by hand: agree the terms and add them to AffiliateRail in the app. */
export const StageFinderStageChange = {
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
export type StageFinderStageChange =
  | (typeof StageFinderStageChange)[keyof typeof StageFinderStageChange]
  | (string & {});

export const stageFinderStageChangeSchema: EnumSchema<StageFinderStageChange> =
  s.enumOf<StageFinderStageChange>(StageFinderStageChange);
