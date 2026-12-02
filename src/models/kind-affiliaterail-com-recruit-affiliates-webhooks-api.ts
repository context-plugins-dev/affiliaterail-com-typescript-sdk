import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `slack` sends a Slack message to a Slack incoming webhook address instead of signed JSON */
export const KindAffiliaterailComRecruitAffiliatesWebhooksApi = {
  Webhook: "webhook",
  Slack: "slack",
} as const;
export type KindAffiliaterailComRecruitAffiliatesWebhooksApi =
  | (typeof KindAffiliaterailComRecruitAffiliatesWebhooksApi)[keyof typeof KindAffiliaterailComRecruitAffiliatesWebhooksApi]
  | (string & {});

export const kindAffiliaterailComRecruitAffiliatesWebhooksApiSchema: EnumSchema<KindAffiliaterailComRecruitAffiliatesWebhooksApi> =
  s.enumOf<KindAffiliaterailComRecruitAffiliatesWebhooksApi>(
    KindAffiliaterailComRecruitAffiliatesWebhooksApi,
  );
