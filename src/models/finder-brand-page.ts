import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderBrandInternalSchema, finderBrandSchema, type FinderBrand } from "./finder-brand.js";

export type FinderBrandPage = {
  data: FinderBrand[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderBrandPageProperties: s.Shape<FinderBrandPage> = {
  data: s.array(s.lazy(() => finderBrandInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderBrandPageInternalSchema: Schema<FinderBrandPage> = s.object<FinderBrandPage>(
  finderBrandPageProperties,
  { additionalProperties: s.json() },
);

export const finderBrandPageSchema: Schema<FinderBrandPage> = s.lazySchema(() =>
  s.object<FinderBrandPage>(
    {
      ...finderBrandPageProperties,
      data: s.array(s.lazy(() => finderBrandSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
