import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnInternalSchema, columnSchema, type Column } from "./column.js";
import { finderPipelineMetricSchema, type FinderPipelineMetric } from "./finder-pipeline-metric.js";

export type FinderPipeline = {
  /** @default "finder_pipeline" */
  object?: "finder_pipeline";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  columns: Column[];
  metrics: FinderPipelineMetric[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderPipelineProperties: s.Shape<FinderPipeline> = {
  object: s.defaulted(s.literal("finder_pipeline"), "finder_pipeline"),
  brandId: s.string(),
  columns: s.array(s.lazy(() => columnInternalSchema)),
  metrics: s.array(s.lazy(() => finderPipelineMetricSchema)),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderPipelineInternalSchema: Schema<FinderPipeline> = s.object<FinderPipeline>(
  finderPipelineProperties,
  { additionalProperties: s.json() },
);

export const finderPipelineSchema: Schema<FinderPipeline> = s.lazySchema(() =>
  s.object<FinderPipeline>(
    {
      ...finderPipelineProperties,
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
      columns: s.array(s.lazy(() => columnSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
