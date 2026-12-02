import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderListInternalSchema, finderListSchema, type FinderList } from "./finder-list.js";

export type FinderListPage = {
  data: FinderList[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderListPageProperties: s.Shape<FinderListPage> = {
  data: s.array(s.lazy(() => finderListInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderListPageInternalSchema: Schema<FinderListPage> = s.object<FinderListPage>(
  finderListPageProperties,
  { additionalProperties: s.json() },
);

export const finderListPageSchema: Schema<FinderListPage> = s.lazySchema(() =>
  s.object<FinderListPage>(
    {
      ...finderListPageProperties,
      data: s.array(s.lazy(() => finderListSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
