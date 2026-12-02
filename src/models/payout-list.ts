import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payoutInternalSchema, payoutSchema, type Payout } from "./payout.js";

export type PayoutList = {
  data: Payout[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutListProperties: s.Shape<PayoutList> = {
  data: s.array(s.lazy(() => payoutInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const payoutListInternalSchema: Schema<PayoutList> = s.object<PayoutList>(payoutListProperties, {
  additionalProperties: s.json(),
});

export const payoutListSchema: Schema<PayoutList> = s.lazySchema(() =>
  s.object<PayoutList>(
    {
      ...payoutListProperties,
      data: s.array(s.lazy(() => payoutSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
