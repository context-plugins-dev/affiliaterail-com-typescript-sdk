import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./unions/condition-rule-branch-any-of.js";

export type ConditionRuleBranchWithAny = {
  any: ConditionRuleBranchAnyOf[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionRuleBranchWithAnySchema: Schema<ConditionRuleBranchWithAny> =
  s.object<ConditionRuleBranchWithAny>(
    {
      any: s.array(s.lazy(() => conditionRuleBranchAnyOfSchema)),
    },
    { additionalProperties: s.json() },
  );
