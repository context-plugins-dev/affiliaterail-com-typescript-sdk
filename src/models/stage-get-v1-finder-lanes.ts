import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only this stage's lanes */
export const StageGetV1FinderLanes = {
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
export type StageGetV1FinderLanes =
  | (typeof StageGetV1FinderLanes)[keyof typeof StageGetV1FinderLanes]
  | (string & {});

export const stageGetV1FinderLanesSchema: EnumSchema<StageGetV1FinderLanes> =
  s.enumOf<StageGetV1FinderLanes>(StageGetV1FinderLanes);
