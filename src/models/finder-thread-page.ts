import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderThreadInternalSchema, finderThreadSchema, type FinderThread } from "./finder-thread.js";

export type FinderThreadPage = {
  data: FinderThread[];
  hasMore: boolean;
  /** Pass as `cursor` with the same filters for the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderThreadPageProperties: s.Shape<FinderThreadPage> = {
  data: s.array(s.lazy(() => finderThreadInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const finderThreadPageInternalSchema: Schema<FinderThreadPage> = s.object<FinderThreadPage>(
  finderThreadPageProperties,
  { additionalProperties: s.json() },
);

export const finderThreadPageSchema: Schema<FinderThreadPage> = s.lazySchema(() =>
  s.object<FinderThreadPage>(
    {
      ...finderThreadPageProperties,
      data: s.array(s.lazy(() => finderThreadSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
