import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { saleInternalSchema, saleSchema, type Sale } from "./sale.js";

export type SaleList = {
  data: Sale[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const saleListProperties: s.Shape<SaleList> = {
  data: s.array(s.lazy(() => saleInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const saleListInternalSchema: Schema<SaleList> = s.object<SaleList>(saleListProperties, {
  additionalProperties: s.json(),
});

export const saleListSchema: Schema<SaleList> = s.lazySchema(() =>
  s.object<SaleList>(
    {
      ...saleListProperties,
      data: s.array(s.lazy(() => saleSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
