import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Stage = {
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
export type Stage = (typeof Stage)[keyof typeof Stage] | (string & {});

export const stageSchema: EnumSchema<Stage> = s.enumOf<Stage>(Stage);
