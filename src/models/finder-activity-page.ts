import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderActivitySchema, type FinderActivity } from "./finder-activity.js";

export type FinderActivityPage = {
  data: FinderActivity[];
  hasMore: boolean;
  /** Pass as `cursor` with the same filters to get older lines. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderActivityPageSchema: Schema<FinderActivityPage> = s.object<FinderActivityPage>(
  {
    data: s.array(s.lazy(() => finderActivitySchema)),
    hasMore: s.boolean(),
    nextCursor: s.nullable(s.string()),
    _keysMap: {
      hasMore: "has_more",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
