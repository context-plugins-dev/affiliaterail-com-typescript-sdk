import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termSchema, type Term } from "./term.js";

export type PayoutBatch = {
  /** Prefixed id (`batch_…`) */
  id: string;
  /** @default "payout_batch" */
  object?: "payout_batch";
  /** Prefixed id (`prg_…`) */
  programId: string;
  term: Term;
  /** ISO-8601, UTC */
  periodStart: Date;
  /** ISO-8601, UTC */
  periodEnd: Date;
  /** ISO-4217 */
  currency: string;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  totalMinor: number;
  payoutCount: number;
  generatedByUserId: string | null;
  /** ISO-8601, UTC */
  executedAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutBatchProperties: s.Shape<PayoutBatch> = {
  id: s.string(),
  object: s.defaulted(s.literal("payout_batch"), "payout_batch"),
  programId: s.string(),
  term: termSchema,
  periodStart: s.dateTime(),
  periodEnd: s.dateTime(),
  currency: s.string(),
  totalMinor: s.int(),
  payoutCount: s.int(),
  generatedByUserId: s.nullable(s.string()),
  executedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    periodStart: "period_start",
    periodEnd: "period_end",
    totalMinor: "total_minor",
    payoutCount: "payout_count",
    generatedByUserId: "generated_by_user_id",
    executedAt: "executed_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const payoutBatchInternalSchema: Schema<PayoutBatch> = s.object<PayoutBatch>(payoutBatchProperties, {
  additionalProperties: s.json(),
});

export const payoutBatchSchema: Schema<PayoutBatch> = s.lazySchema(() =>
  s.object<PayoutBatch>(
    {
      ...payoutBatchProperties,
      id: s.string().check(s.pattern("^(sample_)?batch_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
