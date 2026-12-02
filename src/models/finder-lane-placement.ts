import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderLanePlacement = {
  /** A lane of the card's current stage, or null for the stage's main column */
  laneId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderLanePlacementProperties: s.Shape<FinderLanePlacement> = {
  laneId: s.nullable(s.string()),
  _keysMap: {
    laneId: "lane_id",
  },
};

export const finderLanePlacementInternalSchema: Schema<FinderLanePlacement> = s.object<FinderLanePlacement>(
  finderLanePlacementProperties,
  { additionalProperties: s.json() },
);

export const finderLanePlacementSchema: Schema<FinderLanePlacement> = s.lazySchema(() =>
  s.object<FinderLanePlacement>(
    {
      ...finderLanePlacementProperties,
      laneId: s.nullable(s.string().check(s.pattern("^(sample_)?fpln_"))),
    },
    { additionalProperties: s.json() },
  ),
);
