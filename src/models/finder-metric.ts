import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderMetric = {
  name: string | null;
  value: number | null;
  band: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderMetricSchema: Schema<FinderMetric> = s.object<FinderMetric>(
  {
    name: s.nullable(s.string()),
    value: s.nullable(s.float64()),
    band: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
