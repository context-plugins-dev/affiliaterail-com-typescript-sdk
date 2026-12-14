import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./unions/condition-rule-branch-any-of.js";

export type ConditionRuleBranchWithNot = {
  /**
   * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
   * }`. Numeric ranges are inclusive.
   */
  not: ConditionRuleBranchAnyOf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionRuleBranchWithNotSchema: Schema<ConditionRuleBranchWithNot> =
  s.object<ConditionRuleBranchWithNot>(
    {
      not: conditionRuleBranchAnyOfSchema,
    },
    { additionalProperties: s.json() },
  );
