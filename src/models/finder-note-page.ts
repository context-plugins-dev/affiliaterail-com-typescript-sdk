import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderNoteInternalSchema, finderNoteSchema, type FinderNote } from "./finder-note.js";

export type FinderNotePage = {
  data: FinderNote[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderNotePageProperties: s.Shape<FinderNotePage> = {
  data: s.array(s.lazy(() => finderNoteInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderNotePageInternalSchema: Schema<FinderNotePage> = s.object<FinderNotePage>(
  finderNotePageProperties,
  { additionalProperties: s.json() },
);

export const finderNotePageSchema: Schema<FinderNotePage> = s.lazySchema(() =>
  s.object<FinderNotePage>(
    {
      ...finderNotePageProperties,
      data: s.array(s.lazy(() => finderNoteSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
