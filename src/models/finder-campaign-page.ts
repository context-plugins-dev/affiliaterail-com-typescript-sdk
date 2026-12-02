import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderCampaignInternalSchema,
  finderCampaignSchema,
  type FinderCampaign,
} from "./finder-campaign.js";

export type FinderCampaignPage = {
  data: FinderCampaign[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCampaignPageProperties: s.Shape<FinderCampaignPage> = {
  data: s.array(s.lazy(() => finderCampaignInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderCampaignPageInternalSchema: Schema<FinderCampaignPage> = s.object<FinderCampaignPage>(
  finderCampaignPageProperties,
  { additionalProperties: s.json() },
);

export const finderCampaignPageSchema: Schema<FinderCampaignPage> = s.lazySchema(() =>
  s.object<FinderCampaignPage>(
    {
      ...finderCampaignPageProperties,
      data: s.array(s.lazy(() => finderCampaignSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
