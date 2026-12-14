import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Action, actionSchema } from "./action.js";
import { ApprovalMode, approvalModeSchema } from "./approval-mode.js";
import {
  branchWithoutPositionInternalSchema,
  branchWithoutPositionSchema,
  type BranchWithoutPosition,
} from "./branch-without-position.js";
import { RateType, rateTypeSchema } from "./rate-type.js";
import {
  StatusAffiliaterailComCommissionRulesApi,
  statusAffiliaterailComCommissionRulesApiSchema,
} from "./status-affiliaterail-com-commission-rules-api.js";
import { Trigger, triggerSchema } from "./trigger.js";

export type RuleCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  description?: string | null;
  /** Prefixed id (`grp_…`) */
  groupId?: string | null;
  /** Prefixed id (`part_…`) */
  partnerId?: string | null;
  /** @default Trigger.NewPayment */
  trigger?: Trigger;
  /** @default Action.GenerateCommission */
  action?: Action;
  /** @default RateType.Percent */
  rateType?: RateType;
  /** @default 2000 */
  rateValue?: number;
  /** @default ApprovalMode.Immediate */
  approvalMode?: ApprovalMode;
  approvalDelayDays?: number | null;
  /** @default 100 */
  priority?: number;
  /** @default StatusAffiliaterailComCommissionRulesApi.Active */
  status?: StatusAffiliaterailComCommissionRulesApi;
  branches?: BranchWithoutPosition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleCreateProperties: s.Shape<RuleCreate> = {
  programId: s.string(),
  name: s.string(),
  description: s.optionalNullable(s.string()),
  groupId: s.optionalNullable(s.string()),
  partnerId: s.optionalNullable(s.string()),
  trigger: s.defaulted(triggerSchema, Trigger.NewPayment),
  action: s.defaulted(actionSchema, Action.GenerateCommission),
  rateType: s.defaulted(rateTypeSchema, RateType.Percent),
  rateValue: s.defaulted(s.int(), 2000),
  approvalMode: s.defaulted(approvalModeSchema, ApprovalMode.Immediate),
  approvalDelayDays: s.optionalNullable(s.int()),
  priority: s.defaulted(s.int(), 100),
  status: s.defaulted(
    statusAffiliaterailComCommissionRulesApiSchema,
    StatusAffiliaterailComCommissionRulesApi.Active,
  ),
  branches: s.optional(s.array(s.lazy(() => branchWithoutPositionInternalSchema))),
  _keysMap: {
    programId: "program_id",
    groupId: "group_id",
    partnerId: "partner_id",
    rateType: "rate_type",
    rateValue: "rate_value",
    approvalMode: "approval_mode",
    approvalDelayDays: "approval_delay_days",
  },
};

export const ruleCreateInternalSchema: Schema<RuleCreate> = s.object<RuleCreate>(ruleCreateProperties, {
  additionalProperties: s.json(),
});

export const ruleCreateSchema: Schema<RuleCreate> = s.lazySchema(() =>
  s.object<RuleCreate>(
    {
      ...ruleCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      name: s.string().check(s.minLength(1)),
      groupId: s.optionalNullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      partnerId: s.optionalNullable(s.string().check(s.pattern("^(sample_)?part_"))),
      rateValue: s.defaulted(s.int().check(s.gte(0)), 2000),
      approvalDelayDays: s.optionalNullable(s.int().check(s.gte(1))),
      branches: s.optional(s.array(s.lazy(() => branchWithoutPositionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
