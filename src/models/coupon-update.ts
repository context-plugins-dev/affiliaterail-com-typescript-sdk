import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CouponUpdate = {
  externalId?: string | null;
  /** Prefixed id (`part_…`) */
  partnerId?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const couponUpdateProperties: s.Shape<CouponUpdate> = {
  externalId: s.optionalNullable(s.string()),
  partnerId: s.optionalNullable(s.string()),
  _keysMap: {
    externalId: "external_id",
    partnerId: "partner_id",
  },
};

export const couponUpdateInternalSchema: Schema<CouponUpdate> = s.object<CouponUpdate>(
  couponUpdateProperties,
  { additionalProperties: s.json() },
);

export const couponUpdateSchema: Schema<CouponUpdate> = s.lazySchema(() =>
  s.object<CouponUpdate>(
    {
      ...couponUpdateProperties,
      partnerId: s.optionalNullable(s.string().check(s.pattern("^(sample_)?part_"))),
    },
    { additionalProperties: s.json() },
  ),
);
