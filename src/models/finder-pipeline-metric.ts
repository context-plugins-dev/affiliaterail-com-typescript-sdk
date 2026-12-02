import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderPipelineMetric = {
  key: string;
  label: string;
  allTime: number | null;
  last30Days: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderPipelineMetricSchema: Schema<FinderPipelineMetric> = s.object<FinderPipelineMetric>(
  {
    key: s.string(),
    label: s.string(),
    allTime: s.nullable(s.float64()),
    last30Days: s.nullable(s.float64()),
    _keysMap: {
      allTime: "all_time",
      last30Days: "last_30_days",
    },
  },
  { additionalProperties: s.json() },
);
