import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderProspectInternalSchema,
  finderProspectSchema,
  type FinderProspect,
} from "./finder-prospect.js";

export type FinderSavedProspectPage = {
  data: FinderProspect[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSavedProspectPageProperties: s.Shape<FinderSavedProspectPage> = {
  data: s.array(s.lazy(() => finderProspectInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderSavedProspectPageInternalSchema: Schema<FinderSavedProspectPage> =
  s.object<FinderSavedProspectPage>(finderSavedProspectPageProperties, { additionalProperties: s.json() });

export const finderSavedProspectPageSchema: Schema<FinderSavedProspectPage> = s.lazySchema(() =>
  s.object<FinderSavedProspectPage>(
    {
      ...finderSavedProspectPageProperties,
      data: s.array(s.lazy(() => finderProspectSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
