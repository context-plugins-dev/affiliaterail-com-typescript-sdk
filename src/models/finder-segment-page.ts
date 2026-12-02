import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderSegmentInternalSchema, finderSegmentSchema, type FinderSegment } from "./finder-segment.js";

export type FinderSegmentPage = {
  data: FinderSegment[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSegmentPageProperties: s.Shape<FinderSegmentPage> = {
  data: s.array(s.lazy(() => finderSegmentInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderSegmentPageInternalSchema: Schema<FinderSegmentPage> = s.object<FinderSegmentPage>(
  finderSegmentPageProperties,
  { additionalProperties: s.json() },
);

export const finderSegmentPageSchema: Schema<FinderSegmentPage> = s.lazySchema(() =>
  s.object<FinderSegmentPage>(
    {
      ...finderSegmentPageProperties,
      data: s.array(s.lazy(() => finderSegmentSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
