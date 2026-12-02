import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { balanceInternalSchema, balanceSchema, type Balance } from "./balance.js";

export type BalanceList = {
  data: Balance[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const balanceListProperties: s.Shape<BalanceList> = {
  data: s.array(s.lazy(() => balanceInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const balanceListInternalSchema: Schema<BalanceList> = s.object<BalanceList>(balanceListProperties, {
  additionalProperties: s.json(),
});

export const balanceListSchema: Schema<BalanceList> = s.lazySchema(() =>
  s.object<BalanceList>(
    {
      ...balanceListProperties,
      data: s.array(s.lazy(() => balanceSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
