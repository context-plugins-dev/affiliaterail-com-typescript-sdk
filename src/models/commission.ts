import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";
import {
  statusAffiliaterailComCommissionsApiSchema,
  type StatusAffiliaterailComCommissionsApi,
} from "./status-affiliaterail-com-commissions-api.js";

export type Commission = {
  /** Prefixed id (`com_…`) */
  id: string;
  /** @default "commission" */
  object?: "commission";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Prefixed id (`sale_…`) */
  saleId: string | null;
  /** Prefixed id (`cus_…`) */
  customerId: string | null;
  /** Which commission rule produced it */
  ruleId: string | null;
  /** And which branch */
  ruleBranchId: string | null;
  kind: Kind;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  revenueMinor: number | null;
  /** ISO-4217 */
  currency: string;
  status: StatusAffiliaterailComCommissionsApi;
  /** ISO-8601, UTC */
  matureAt: Date | null;
  /** ISO-8601, UTC */
  approvedAt: Date | null;
  /** ISO-8601, UTC */
  voidedAt: Date | null;
  voidReason: string | null;
  /** Prefixed id (`pyt_…`) */
  payoutId: string | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commissionProperties: s.Shape<Commission> = {
  id: s.string(),
  object: s.defaulted(s.literal("commission"), "commission"),
  programId: s.string(),
  partnerId: s.string(),
  saleId: s.nullable(s.string()),
  customerId: s.nullable(s.string()),
  ruleId: s.nullable(s.string()),
  ruleBranchId: s.nullable(s.string()),
  kind: kindSchema,
  amountMinor: s.int(),
  revenueMinor: s.nullable(s.int()),
  currency: s.string(),
  status: statusAffiliaterailComCommissionsApiSchema,
  matureAt: s.nullable(s.dateTime()),
  approvedAt: s.nullable(s.dateTime()),
  voidedAt: s.nullable(s.dateTime()),
  voidReason: s.nullable(s.string()),
  payoutId: s.nullable(s.string()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    saleId: "sale_id",
    customerId: "customer_id",
    ruleId: "rule_id",
    ruleBranchId: "rule_branch_id",
    amountMinor: "amount_minor",
    revenueMinor: "revenue_minor",
    matureAt: "mature_at",
    approvedAt: "approved_at",
    voidedAt: "voided_at",
    voidReason: "void_reason",
    payoutId: "payout_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const commissionInternalSchema: Schema<Commission> = s.object<Commission>(commissionProperties, {
  additionalProperties: s.json(),
});

export const commissionSchema: Schema<Commission> = s.lazySchema(() =>
  s.object<Commission>(
    {
      ...commissionProperties,
      id: s.string().check(s.pattern("^(sample_)?com_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      saleId: s.nullable(s.string().check(s.pattern("^(sample_)?sale_"))),
      customerId: s.nullable(s.string().check(s.pattern("^(sample_)?cus_"))),
      ruleId: s.nullable(s.string().check(s.pattern("^(sample_)?flw_"))),
      ruleBranchId: s.nullable(s.string().check(s.pattern("^(sample_)?flb_"))),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
      payoutId: s.nullable(s.string().check(s.pattern("^(sample_)?pyt_"))),
    },
    { additionalProperties: s.json() },
  ),
);
