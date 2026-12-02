import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderDealInternalSchema, finderDealSchema, type FinderDeal } from "./finder-deal.js";

export type FinderDealPage = {
  data: FinderDeal[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealPageProperties: s.Shape<FinderDealPage> = {
  data: s.array(s.lazy(() => finderDealInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderDealPageInternalSchema: Schema<FinderDealPage> = s.object<FinderDealPage>(
  finderDealPageProperties,
  { additionalProperties: s.json() },
);

export const finderDealPageSchema: Schema<FinderDealPage> = s.lazySchema(() =>
  s.object<FinderDealPage>(
    {
      ...finderDealPageProperties,
      data: s.array(s.lazy(() => finderDealSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
