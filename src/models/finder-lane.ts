import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderLane = {
  /** Prefixed id (`fpln_…`) */
  id: string;
  /** @default "finder_lane" */
  object?: "finder_lane";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  stage: Stage;
  label: string;
  /** Order inside its stage, from 0 */
  position: number;
  colour: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderLaneProperties: s.Shape<FinderLane> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_lane"), "finder_lane"),
  brandId: s.string(),
  stage: stageSchema,
  label: s.string(),
  position: s.int(),
  colour: s.nullable(s.string()),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderLaneInternalSchema: Schema<FinderLane> = s.object<FinderLane>(finderLaneProperties, {
  additionalProperties: s.json(),
});

export const finderLaneSchema: Schema<FinderLane> = s.lazySchema(() =>
  s.object<FinderLane>(
    {
      ...finderLaneProperties,
      id: s.string().check(s.pattern("^(sample_)?fpln_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
