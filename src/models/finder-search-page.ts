import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderSearchInternalSchema, finderSearchSchema, type FinderSearch } from "./finder-search.js";

export type FinderSearchPage = {
  data: FinderSearch[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSearchPageProperties: s.Shape<FinderSearchPage> = {
  data: s.array(s.lazy(() => finderSearchInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderSearchPageInternalSchema: Schema<FinderSearchPage> = s.object<FinderSearchPage>(
  finderSearchPageProperties,
  { additionalProperties: s.json() },
);

export const finderSearchPageSchema: Schema<FinderSearchPage> = s.lazySchema(() =>
  s.object<FinderSearchPage>(
    {
      ...finderSearchPageProperties,
      data: s.array(s.lazy(() => finderSearchSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
