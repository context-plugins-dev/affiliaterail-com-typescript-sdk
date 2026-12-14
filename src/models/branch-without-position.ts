import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./unions/condition-rule-branch-any-of.js";

export type BranchWithoutPosition = {
  /** Prefixed id (`flb_…`) */
  id?: string;
  label?: string | null;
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

const branchWithoutPositionProperties: s.Shape<BranchWithoutPosition> = {
  id: s.optional(s.string()),
  label: s.optionalNullable(s.string()),
  conditions: conditionRuleBranchAnyOfSchema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  _keysMap: {
    rateType: "rate_type",
    rateValue: "rate_value",
  },
};

export const branchWithoutPositionInternalSchema: Schema<BranchWithoutPosition> =
  s.object<BranchWithoutPosition>(branchWithoutPositionProperties, { additionalProperties: s.json() });

export const branchWithoutPositionSchema: Schema<BranchWithoutPosition> = s.lazySchema(() =>
  s.object<BranchWithoutPosition>(
    {
      ...branchWithoutPositionProperties,
      id: s.optional(s.string().check(s.pattern("^(sample_)?flb_"))),
      rateValue: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
