import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleInternalSchema, ruleSchema, type Rule } from "./rule.js";

export type RuleList = {
  data: Rule[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleListProperties: s.Shape<RuleList> = {
  data: s.array(s.lazy(() => ruleInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const ruleListInternalSchema: Schema<RuleList> = s.object<RuleList>(ruleListProperties, {
  additionalProperties: s.json(),
});

export const ruleListSchema: Schema<RuleList> = s.lazySchema(() =>
  s.object<RuleList>(
    {
      ...ruleListProperties,
      data: s.array(s.lazy(() => ruleSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
