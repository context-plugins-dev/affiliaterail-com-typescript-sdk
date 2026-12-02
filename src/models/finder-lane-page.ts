import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderLaneInternalSchema, finderLaneSchema, type FinderLane } from "./finder-lane.js";

export type FinderLanePage = {
  data: FinderLane[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderLanePageProperties: s.Shape<FinderLanePage> = {
  data: s.array(s.lazy(() => finderLaneInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderLanePageInternalSchema: Schema<FinderLanePage> = s.object<FinderLanePage>(
  finderLanePageProperties,
  { additionalProperties: s.json() },
);

export const finderLanePageSchema: Schema<FinderLanePage> = s.lazySchema(() =>
  s.object<FinderLanePage>(
    {
      ...finderLanePageProperties,
      data: s.array(s.lazy(() => finderLaneSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
