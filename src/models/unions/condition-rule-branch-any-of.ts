import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  conditionRuleBranchWithAnySchema,
  type ConditionRuleBranchWithAny,
} from "../condition-rule-branch-with-any.js";
import {
  conditionRuleBranchWithNotSchema,
  type ConditionRuleBranchWithNot,
} from "../condition-rule-branch-with-not.js";
import { conditionRuleBranchSchema, type ConditionRuleBranch } from "../condition-rule-branch.js";
import { conditionSchema, type Condition } from "../condition.js";

/**
 * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
 * }`. Numeric ranges are inclusive.
 */
export type ConditionRuleBranchAnyOf =
  | Condition
  | ConditionRuleBranch
  | ConditionRuleBranchWithAny
  | ConditionRuleBranchWithNot;

export const conditionRuleBranchAnyOfSchema: Schema<ConditionRuleBranchAnyOf> =
  s.of<ConditionRuleBranchAnyOf>(
    s.union([
      s.lazy(() => conditionSchema),
      s.lazy(() => conditionRuleBranchSchema),
      s.lazy(() => conditionRuleBranchWithAnySchema),
      s.lazy(() => conditionRuleBranchWithNotSchema),
    ]),
  );
