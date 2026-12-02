import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { approvalModeSchema, type ApprovalMode } from "./approval-mode.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import { ruleBranchInternalSchema, ruleBranchSchema, type RuleBranch } from "./rule-branch.js";
import {
  statusAffiliaterailComCommissionRulesApiSchema,
  type StatusAffiliaterailComCommissionRulesApi,
} from "./status-affiliaterail-com-commission-rules-api.js";
import { triggerSchema, type Trigger } from "./trigger.js";

export type Rule = {
  /** Prefixed id (`flw_…`) */
  id: string;
  /** @default "rule" */
  object?: "rule";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`grp_…`) */
  groupId: string | null;
  /** Prefixed id (`part_…`) */
  partnerId: string | null;
  name: string;
  description: string | null;
  trigger: Trigger;
  action: Action;
  rateType: RateType;
  /** Basis points for percent, minor units for fixed. The fallback when no branch matches. */
  rateValue: number;
  approvalMode: ApprovalMode;
  approvalDelayDays: number | null;
  /** Lower runs first */
  priority: number;
  status: StatusAffiliaterailComCommissionRulesApi;
  /** Prefixed id (`grp_…`) */
  switchToGroupId: string | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  branches: RuleBranch[];
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleProperties: s.Shape<Rule> = {
  id: s.string(),
  object: s.defaulted(s.literal("rule"), "rule"),
  programId: s.string(),
  groupId: s.nullable(s.string()),
  partnerId: s.nullable(s.string()),
  name: s.string(),
  description: s.nullable(s.string()),
  trigger: triggerSchema,
  action: actionSchema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  approvalMode: approvalModeSchema,
  approvalDelayDays: s.nullable(s.int()),
  priority: s.int(),
  status: statusAffiliaterailComCommissionRulesApiSchema,
  switchToGroupId: s.nullable(s.string()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  branches: s.array(s.lazy(() => ruleBranchInternalSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    groupId: "group_id",
    partnerId: "partner_id",
    rateType: "rate_type",
    rateValue: "rate_value",
    approvalMode: "approval_mode",
    approvalDelayDays: "approval_delay_days",
    switchToGroupId: "switch_to_group_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const ruleInternalSchema: Schema<Rule> = s.object<Rule>(ruleProperties, {
  additionalProperties: s.json(),
});

export const ruleSchema: Schema<Rule> = s.lazySchema(() =>
  s.object<Rule>(
    {
      ...ruleProperties,
      id: s.string().check(s.pattern("^(sample_)?flw_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      groupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      partnerId: s.nullable(s.string().check(s.pattern("^(sample_)?part_"))),
      switchToGroupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      branches: s.array(s.lazy(() => ruleBranchSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
