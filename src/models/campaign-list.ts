import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { campaignInternalSchema, campaignSchema, type Campaign } from "./campaign.js";

export type CampaignList = {
  data: Campaign[];
  hasMore: boolean;
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const campaignListProperties: s.Shape<CampaignList> = {
  data: s.array(s.lazy(() => campaignInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const campaignListInternalSchema: Schema<CampaignList> = s.object<CampaignList>(
  campaignListProperties,
  { additionalProperties: s.json() },
);

export const campaignListSchema: Schema<CampaignList> = s.lazySchema(() =>
  s.object<CampaignList>(
    {
      ...campaignListProperties,
      data: s.array(s.lazy(() => campaignSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
