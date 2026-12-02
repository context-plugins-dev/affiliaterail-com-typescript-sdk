import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdInternalSchema, createdSchema, type Created } from "./created.js";
import { payoutBatchInternalSchema, payoutBatchSchema, type PayoutBatch } from "./payout-batch.js";
import { skippedInternalSchema, skippedSchema, type Skipped } from "./skipped.js";

export type PayoutBatchRun = {
  /** @default "payout_batch_run" */
  object?: "payout_batch_run";
  batches: PayoutBatch[];
  created: Created[];
  upgraded: string[];
  refreshed: string[];
  skipped: Skipped[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutBatchRunProperties: s.Shape<PayoutBatchRun> = {
  object: s.defaulted(s.literal("payout_batch_run"), "payout_batch_run"),
  batches: s.array(s.lazy(() => payoutBatchInternalSchema)),
  created: s.array(s.lazy(() => createdInternalSchema)),
  upgraded: s.array(s.string()),
  refreshed: s.array(s.string()),
  skipped: s.array(s.lazy(() => skippedInternalSchema)),
};

export const payoutBatchRunInternalSchema: Schema<PayoutBatchRun> = s.object<PayoutBatchRun>(
  payoutBatchRunProperties,
  { additionalProperties: s.json() },
);

export const payoutBatchRunSchema: Schema<PayoutBatchRun> = s.lazySchema(() =>
  s.object<PayoutBatchRun>(
    {
      ...payoutBatchRunProperties,
      batches: s.array(s.lazy(() => payoutBatchSchema)),
      created: s.array(s.lazy(() => createdSchema)),
      upgraded: s.array(s.string().check(s.pattern("^(sample_)?pyt_"))),
      refreshed: s.array(s.string().check(s.pattern("^(sample_)?pyt_"))),
      skipped: s.array(s.lazy(() => skippedSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
