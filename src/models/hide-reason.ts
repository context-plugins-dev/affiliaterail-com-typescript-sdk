import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HideReason = {
  SellsOwnProduct: "sells_own_product",
  WrongAudience: "wrong_audience",
  TooSmall: "too_small",
  TooBig: "too_big",
  NotMyTopic: "not_my_topic",
  Other: "other",
} as const;
export type HideReason = (typeof HideReason)[keyof typeof HideReason] | (string & {});

export const hideReasonSchema: EnumSchema<HideReason> = s.enumOf<HideReason>(HideReason);
