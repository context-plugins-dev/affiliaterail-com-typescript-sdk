import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderCreditEntryInternalSchema,
  finderCreditEntrySchema,
  type FinderCreditEntry,
} from "./finder-credit-entry.js";

export type FinderCreditEntryPage = {
  data: FinderCreditEntry[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCreditEntryPageProperties: s.Shape<FinderCreditEntryPage> = {
  data: s.array(s.lazy(() => finderCreditEntryInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderCreditEntryPageInternalSchema: Schema<FinderCreditEntryPage> =
  s.object<FinderCreditEntryPage>(finderCreditEntryPageProperties, { additionalProperties: s.json() });

export const finderCreditEntryPageSchema: Schema<FinderCreditEntryPage> = s.lazySchema(() =>
  s.object<FinderCreditEntryPage>(
    {
      ...finderCreditEntryPageProperties,
      data: s.array(s.lazy(() => finderCreditEntrySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
