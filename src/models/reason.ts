import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why they're not a fit. Some reasons also tune the brand's settings; `effects` in the answer says
 * which.
 */
export const Reason = {
  SellsOwnProduct: "sells_own_product",
  WrongAudience: "wrong_audience",
  TooSmall: "too_small",
  TooBig: "too_big",
  NotMyTopic: "not_my_topic",
  Other: "other",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
