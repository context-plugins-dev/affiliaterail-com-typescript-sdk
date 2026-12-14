import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./unions/condition-rule-branch-any-of.js";

export type Branch = {
  /** Prefixed id (`flb_…`) */
  id: string;
  position: number;
  label: string | null;
  /**
   * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
   * }`. Numeric ranges are inclusive.
   */
  conditions: ConditionRuleBranchAnyOf;
  rateType: RateType;
  rateValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const branchProperties: s.Shape<Branch> = {
  id: s.string(),
  position: s.int(),
  label: s.nullable(s.string()),
  conditions: conditionRuleBranchAnyOfSchema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  _keysMap: {
    rateType: "rate_type",
    rateValue: "rate_value",
  },
};

export const branchInternalSchema: Schema<Branch> = s.object<Branch>(branchProperties, {
  additionalProperties: s.json(),
});

export const branchSchema: Schema<Branch> = s.lazySchema(() =>
  s.object<Branch>(
    {
      ...branchProperties,
      id: s.string().check(s.pattern("^(sample_)?flb_")),
    },
    { additionalProperties: s.json() },
  ),
);
