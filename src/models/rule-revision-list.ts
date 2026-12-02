import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleRevisionInternalSchema, ruleRevisionSchema, type RuleRevision } from "./rule-revision.js";

export type RuleRevisionList = {
  data: RuleRevision[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleRevisionListProperties: s.Shape<RuleRevisionList> = {
  data: s.array(s.lazy(() => ruleRevisionInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const ruleRevisionListInternalSchema: Schema<RuleRevisionList> = s.object<RuleRevisionList>(
  ruleRevisionListProperties,
  { additionalProperties: s.json() },
);

export const ruleRevisionListSchema: Schema<RuleRevisionList> = s.lazySchema(() =>
  s.object<RuleRevisionList>(
    {
      ...ruleRevisionListProperties,
      data: s.array(s.lazy(() => ruleRevisionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
