import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskFlagInternalSchema, riskFlagSchema, type RiskFlag } from "./risk-flag.js";

export type RiskFlagList = {
  data: RiskFlag[];
  hasMore: boolean;
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const riskFlagListProperties: s.Shape<RiskFlagList> = {
  data: s.array(s.lazy(() => riskFlagInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const riskFlagListInternalSchema: Schema<RiskFlagList> = s.object<RiskFlagList>(
  riskFlagListProperties,
  { additionalProperties: s.json() },
);

export const riskFlagListSchema: Schema<RiskFlagList> = s.lazySchema(() =>
  s.object<RiskFlagList>(
    {
      ...riskFlagListProperties,
      data: s.array(s.lazy(() => riskFlagSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
