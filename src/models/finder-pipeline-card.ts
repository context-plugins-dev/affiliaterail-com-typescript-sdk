import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";
import { dealInternalSchema, dealSchema, type Deal } from "./deal.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderPipelineCard = {
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  name: string;
  channel: Channel;
  url: string | null;
  stage: Stage;
  assigneeUserId: string | null;
  tags: string[];
  deal: Deal | null;
  campaignId: string | null;
  /**
   * The lane the card sits in inside its stage, from `GET /lanes`, or null for the stage's main
   * column
   */
  laneId: string | null;
  /**
   * The follow-up date a teammate set, `YYYY-MM-DD`, or null. The card shows as due from the start
   * of that day (UTC).
   */
  followUpOn: string | null;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderPipelineCardProperties: s.Shape<FinderPipelineCard> = {
  prospectId: s.string(),
  name: s.string(),
  channel: channelSchema,
  url: s.nullable(s.string()),
  stage: stageSchema,
  assigneeUserId: s.nullable(s.string()),
  tags: s.array(s.string()),
  deal: s.nullable(s.lazy(() => dealInternalSchema)),
  campaignId: s.nullable(s.string()),
  laneId: s.nullable(s.string()),
  followUpOn: s.nullable(s.string()),
  updatedAt: s.dateTime(),
  _keysMap: {
    prospectId: "prospect_id",
    assigneeUserId: "assignee_user_id",
    campaignId: "campaign_id",
    laneId: "lane_id",
    followUpOn: "follow_up_on",
    updatedAt: "updated_at",
  },
};

export const finderPipelineCardInternalSchema: Schema<FinderPipelineCard> = s.object<FinderPipelineCard>(
  finderPipelineCardProperties,
  { additionalProperties: s.json() },
);

export const finderPipelineCardSchema: Schema<FinderPipelineCard> = s.lazySchema(() =>
  s.object<FinderPipelineCard>(
    {
      ...finderPipelineCardProperties,
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
      deal: s.nullable(s.lazy(() => dealSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
