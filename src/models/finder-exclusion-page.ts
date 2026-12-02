import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderExclusionInternalSchema,
  finderExclusionSchema,
  type FinderExclusion,
} from "./finder-exclusion.js";

export type FinderExclusionPage = {
  data: FinderExclusion[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderExclusionPageProperties: s.Shape<FinderExclusionPage> = {
  data: s.array(s.lazy(() => finderExclusionInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderExclusionPageInternalSchema: Schema<FinderExclusionPage> = s.object<FinderExclusionPage>(
  finderExclusionPageProperties,
  { additionalProperties: s.json() },
);

export const finderExclusionPageSchema: Schema<FinderExclusionPage> = s.lazySchema(() =>
  s.object<FinderExclusionPage>(
    {
      ...finderExclusionPageProperties,
      data: s.array(s.lazy(() => finderExclusionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
