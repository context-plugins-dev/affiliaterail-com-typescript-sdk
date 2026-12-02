import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payoutBatchInternalSchema, payoutBatchSchema, type PayoutBatch } from "./payout-batch.js";

export type PayoutBatchList = {
  data: PayoutBatch[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutBatchListProperties: s.Shape<PayoutBatchList> = {
  data: s.array(s.lazy(() => payoutBatchInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const payoutBatchListInternalSchema: Schema<PayoutBatchList> = s.object<PayoutBatchList>(
  payoutBatchListProperties,
  { additionalProperties: s.json() },
);

export const payoutBatchListSchema: Schema<PayoutBatchList> = s.lazySchema(() =>
  s.object<PayoutBatchList>(
    {
      ...payoutBatchListProperties,
      data: s.array(s.lazy(() => payoutBatchSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
