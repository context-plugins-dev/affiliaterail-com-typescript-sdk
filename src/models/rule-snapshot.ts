import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { approvalModeSchema, type ApprovalMode } from "./approval-mode.js";
import { branchInternalSchema, branchSchema, type Branch } from "./branch.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import {
  statusAffiliaterailComCommissionRulesApiSchema,
  type StatusAffiliaterailComCommissionRulesApi,
} from "./status-affiliaterail-com-commission-rules-api.js";
import { triggerSchema, type Trigger } from "./trigger.js";

/** The rule as it was BEFORE this edit */
export type RuleSnapshot = {
  /** Prefixed id (`flw_…`) */
  id: string;
  name: string;
  /** Prefixed id (`grp_…`) */
  groupId: string | null;
  /** Prefixed id (`part_…`) */
  partnerId: string | null;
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
  branches: Branch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleSnapshotProperties: s.Shape<RuleSnapshot> = {
  id: s.string(),
  name: s.string(),
  groupId: s.nullable(s.string()),
  partnerId: s.nullable(s.string()),
  trigger: triggerSchema,
  action: actionSchema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  approvalMode: approvalModeSchema,
  approvalDelayDays: s.nullable(s.int()),
  priority: s.int(),
  status: statusAffiliaterailComCommissionRulesApiSchema,
  branches: s.array(s.lazy(() => branchInternalSchema)),
  _keysMap: {
    groupId: "group_id",
    partnerId: "partner_id",
    rateType: "rate_type",
    rateValue: "rate_value",
    approvalMode: "approval_mode",
    approvalDelayDays: "approval_delay_days",
  },
};

export const ruleSnapshotInternalSchema: Schema<RuleSnapshot> = s.object<RuleSnapshot>(
  ruleSnapshotProperties,
  { additionalProperties: s.json() },
);

export const ruleSnapshotSchema: Schema<RuleSnapshot> = s.lazySchema(() =>
  s.object<RuleSnapshot>(
    {
      ...ruleSnapshotProperties,
      id: s.string().check(s.pattern("^(sample_)?flw_")),
      groupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      partnerId: s.nullable(s.string().check(s.pattern("^(sample_)?part_"))),
      branches: s.array(s.lazy(() => branchSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
