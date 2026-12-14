import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageFinderStageChangeSchema, type StageFinderStageChange } from "./stage-finder-stage-change.js";

export type FinderStageChange = {
  /** `activated` can't be set by hand: agree the terms and add them to AffiliateRail in the app. */
  stage: StageFinderStageChange;
  /** Required for `declined` and `on_hold`: a reason key from the app's list */
  reason?: string;
  /** Drop the card into this lane of the new stage. Leave out for the stage's main column. */
  laneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderStageChangeProperties: s.Shape<FinderStageChange> = {
  stage: stageFinderStageChangeSchema,
  reason: s.optional(s.string()),
  laneId: s.optional(s.string()),
  _keysMap: {
    laneId: "lane_id",
  },
};

export const finderStageChangeInternalSchema: Schema<FinderStageChange> = s.object<FinderStageChange>(
  finderStageChangeProperties,
  { additionalProperties: s.json() },
);

export const finderStageChangeSchema: Schema<FinderStageChange> = s.lazySchema(() =>
  s.object<FinderStageChange>(
    {
      ...finderStageChangeProperties,
      reason: s.optional(s.string().check(s.maxLength(40))),
      laneId: s.optional(s.string().check(s.pattern("^(sample_)?fpln_"))),
    },
    { additionalProperties: s.json() },
  ),
);
