import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audienceSchema, type Audience } from "./audience.js";
import { finderCampaignStatsSchema, type FinderCampaignStats } from "./finder-campaign-stats.js";
import { stateSchema, type State } from "./state.js";

export type FinderCampaignDetail = {
  /** Prefixed id (`fca_…`) */
  id: string;
  /** @default "finder_campaign" */
  object?: "finder_campaign";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  inboxId: string | null;
  name: string;
  state: State;
  audience: Audience | null;
  /** True once someone approved the current emails in the app */
  approved: boolean;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  stats: FinderCampaignStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCampaignDetailProperties: s.Shape<FinderCampaignDetail> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_campaign"), "finder_campaign"),
  brandId: s.string(),
  inboxId: s.nullable(s.string()),
  name: s.string(),
  state: stateSchema,
  audience: s.nullable(s.lazy(() => audienceSchema)),
  approved: s.boolean(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  stats: finderCampaignStatsSchema,
  _keysMap: {
    brandId: "brand_id",
    inboxId: "inbox_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const finderCampaignDetailInternalSchema: Schema<FinderCampaignDetail> =
  s.object<FinderCampaignDetail>(finderCampaignDetailProperties, { additionalProperties: s.json() });

export const finderCampaignDetailSchema: Schema<FinderCampaignDetail> = s.lazySchema(() =>
  s.object<FinderCampaignDetail>(
    {
      ...finderCampaignDetailProperties,
      id: s.string().check(s.pattern("^(sample_)?fca_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
