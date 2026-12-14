import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./unions/condition-rule-branch-any-of.js";

export type RuleBranch = {
  /** Prefixed id (`flb_…`) */
  id: string;
  /** @default "rule_branch" */
  object?: "rule_branch";
  /** Prefixed id (`flw_…`) */
  ruleId: string;
  position: number;
  label: string | null;
  /**
   * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
   * }`. Numeric ranges are inclusive.
   */
  conditions: ConditionRuleBranchAnyOf;
  rateType: RateType;
  rateValue: number;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleBranchProperties: s.Shape<RuleBranch> = {
  id: s.string(),
  object: s.defaulted(s.literal("rule_branch"), "rule_branch"),
  ruleId: s.string(),
  position: s.int(),
  label: s.nullable(s.string()),
  conditions: conditionRuleBranchAnyOfSchema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    ruleId: "rule_id",
    rateType: "rate_type",
    rateValue: "rate_value",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const ruleBranchInternalSchema: Schema<RuleBranch> = s.object<RuleBranch>(ruleBranchProperties, {
  additionalProperties: s.json(),
});

export const ruleBranchSchema: Schema<RuleBranch> = s.lazySchema(() =>
  s.object<RuleBranch>(
    {
      ...ruleBranchProperties,
      id: s.string().check(s.pattern("^(sample_)?flb_")),
      ruleId: s.string().check(s.pattern("^(sample_)?flw_")),
    },
    { additionalProperties: s.json() },
  ),
);
