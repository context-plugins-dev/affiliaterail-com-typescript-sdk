import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderLaneResult = {
  /** @default "finder_lane_change" */
  object?: "finder_lane_change";
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  stage: Stage;
  laneId: string | null;
  changed: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderLaneResultProperties: s.Shape<FinderLaneResult> = {
  object: s.defaulted(s.literal("finder_lane_change"), "finder_lane_change"),
  prospectId: s.string(),
  stage: stageSchema,
  laneId: s.nullable(s.string()),
  changed: s.boolean(),
  _keysMap: {
    prospectId: "prospect_id",
    laneId: "lane_id",
  },
};

export const finderLaneResultInternalSchema: Schema<FinderLaneResult> = s.object<FinderLaneResult>(
  finderLaneResultProperties,
  { additionalProperties: s.json() },
);

export const finderLaneResultSchema: Schema<FinderLaneResult> = s.lazySchema(() =>
  s.object<FinderLaneResult>(
    {
      ...finderLaneResultProperties,
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
    },
    { additionalProperties: s.json() },
  ),
);
