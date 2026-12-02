import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TriggerAffiliaterailComMessagingApi = {
  Approved: "approved",
  Idle: "idle",
  FirstCommission: "first_commission",
} as const;
export type TriggerAffiliaterailComMessagingApi =
  | (typeof TriggerAffiliaterailComMessagingApi)[keyof typeof TriggerAffiliaterailComMessagingApi]
  | (string & {});

export const triggerAffiliaterailComMessagingApiSchema: EnumSchema<TriggerAffiliaterailComMessagingApi> =
  s.enumOf<TriggerAffiliaterailComMessagingApi>(TriggerAffiliaterailComMessagingApi);
