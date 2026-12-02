import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComMessagingApi = {
  Draft: "draft",
  Scheduled: "scheduled",
  Sending: "sending",
  Paused: "paused",
  Sent: "sent",
} as const;
export type StatusAffiliaterailComMessagingApi =
  | (typeof StatusAffiliaterailComMessagingApi)[keyof typeof StatusAffiliaterailComMessagingApi]
  | (string & {});

export const statusAffiliaterailComMessagingApiSchema: EnumSchema<StatusAffiliaterailComMessagingApi> =
  s.enumOf<StatusAffiliaterailComMessagingApi>(StatusAffiliaterailComMessagingApi);
