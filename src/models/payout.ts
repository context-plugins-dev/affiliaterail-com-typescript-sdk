import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";
import {
  statusAffiliaterailComPayoutsApiSchema,
  type StatusAffiliaterailComPayoutsApi,
} from "./status-affiliaterail-com-payouts-api.js";

export type Payout = {
  /** Prefixed id (`pyt_…`) */
  id: string;
  /** @default "payout" */
  object?: "payout";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Prefixed id (`batch_…`) */
  batchId: string | null;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  /** ISO-4217 */
  currency: string;
  method: Method | null;
  status: StatusAffiliaterailComPayoutsApi;
  /** Why this partner was not paid this period, in words */
  notEligibleReason: string | null;
  externalId: string | null;
  errorCode: string | null;
  errorMessage: string | null;
  /** ISO-8601, UTC */
  periodStart: Date | null;
  /** ISO-8601, UTC */
  periodEnd: Date | null;
  /** ISO-8601, UTC */
  paidAt: Date | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutProperties: s.Shape<Payout> = {
  id: s.string(),
  object: s.defaulted(s.literal("payout"), "payout"),
  programId: s.string(),
  partnerId: s.string(),
  batchId: s.nullable(s.string()),
  amountMinor: s.int(),
  currency: s.string(),
  method: s.nullable(s.lazy(() => methodSchema)),
  status: statusAffiliaterailComPayoutsApiSchema,
  notEligibleReason: s.nullable(s.string()),
  externalId: s.nullable(s.string()),
  errorCode: s.nullable(s.string()),
  errorMessage: s.nullable(s.string()),
  periodStart: s.nullable(s.dateTime()),
  periodEnd: s.nullable(s.dateTime()),
  paidAt: s.nullable(s.dateTime()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    batchId: "batch_id",
    amountMinor: "amount_minor",
    notEligibleReason: "not_eligible_reason",
    externalId: "external_id",
    errorCode: "error_code",
    errorMessage: "error_message",
    periodStart: "period_start",
    periodEnd: "period_end",
    paidAt: "paid_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const payoutInternalSchema: Schema<Payout> = s.object<Payout>(payoutProperties, {
  additionalProperties: s.json(),
});

export const payoutSchema: Schema<Payout> = s.lazySchema(() =>
  s.object<Payout>(
    {
      ...payoutProperties,
      id: s.string().check(s.pattern("^(sample_)?pyt_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      batchId: s.nullable(s.string().check(s.pattern("^(sample_)?batch_"))),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
