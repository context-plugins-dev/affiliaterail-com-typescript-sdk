import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { couponInternalSchema, couponSchema, type Coupon } from "./coupon.js";

export type CouponList = {
  data: Coupon[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const couponListProperties: s.Shape<CouponList> = {
  data: s.array(s.lazy(() => couponInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const couponListInternalSchema: Schema<CouponList> = s.object<CouponList>(couponListProperties, {
  additionalProperties: s.json(),
});

export const couponListSchema: Schema<CouponList> = s.lazySchema(() =>
  s.object<CouponList>(
    {
      ...couponListProperties,
      data: s.array(s.lazy(() => couponSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
