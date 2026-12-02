import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComRecruitAffiliatesWebhooksApi = {
  Pending: "pending",
  Delivered: "delivered",
  Failed: "failed",
} as const;
export type StatusAffiliaterailComRecruitAffiliatesWebhooksApi =
  | (typeof StatusAffiliaterailComRecruitAffiliatesWebhooksApi)[keyof typeof StatusAffiliaterailComRecruitAffiliatesWebhooksApi]
  | (string & {});

export const statusAffiliaterailComRecruitAffiliatesWebhooksApiSchema: EnumSchema<StatusAffiliaterailComRecruitAffiliatesWebhooksApi> =
  s.enumOf<StatusAffiliaterailComRecruitAffiliatesWebhooksApi>(
    StatusAffiliaterailComRecruitAffiliatesWebhooksApi,
  );
