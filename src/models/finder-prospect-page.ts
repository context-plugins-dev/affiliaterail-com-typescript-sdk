import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderProspectInternalSchema,
  finderProspectSchema,
  type FinderProspect,
} from "./finder-prospect.js";

export type FinderProspectPage = {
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

const finderProspectPageProperties: s.Shape<FinderProspectPage> = {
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

export const finderProspectPageInternalSchema: Schema<FinderProspectPage> = s.object<FinderProspectPage>(
  finderProspectPageProperties,
  { additionalProperties: s.json() },
);

export const finderProspectPageSchema: Schema<FinderProspectPage> = s.lazySchema(() =>
  s.object<FinderProspectPage>(
    {
      ...finderProspectPageProperties,
      data: s.array(s.lazy(() => finderProspectSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
