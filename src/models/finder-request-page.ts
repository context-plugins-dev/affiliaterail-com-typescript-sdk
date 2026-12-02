import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderRequestLogEntrySchema, type FinderRequestLogEntry } from "./finder-request-log-entry.js";

export type FinderRequestPage = {
  data: FinderRequestLogEntry[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderRequestPageSchema: Schema<FinderRequestPage> = s.object<FinderRequestPage>(
  {
    data: s.array(s.lazy(() => finderRequestLogEntrySchema)),
    hasMore: s.boolean(),
    totalCount: s.int(),
    nextCursor: s.nullable(s.string()),
    _keysMap: {
      hasMore: "has_more",
      totalCount: "total_count",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
