import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderCampaignStats = {
  members: number;
  enrolled: number;
  sent: number;
  replied: number;
  bounced: number;
  unsubscribed: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderCampaignStatsSchema: Schema<FinderCampaignStats> = s.object<FinderCampaignStats>(
  {
    members: s.int(),
    enrolled: s.int(),
    sent: s.int(),
    replied: s.int(),
    bounced: s.int(),
    unsubscribed: s.int(),
  },
  { additionalProperties: s.json() },
);
