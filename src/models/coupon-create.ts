import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CouponCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  code: string;
  /** Prefixed id (`part_…`) */
  partnerId?: string;
  /** Prefixed id (`grp_…`) */
  groupId?: string;
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const couponCreateProperties: s.Shape<CouponCreate> = {
  programId: s.string(),
  code: s.string(),
  partnerId: s.optional(s.string()),
  groupId: s.optional(s.string()),
  externalId: s.optional(s.string()),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    groupId: "group_id",
    externalId: "external_id",
  },
};

export const couponCreateInternalSchema: Schema<CouponCreate> = s.object<CouponCreate>(
  couponCreateProperties,
  { additionalProperties: s.json() },
);

export const couponCreateSchema: Schema<CouponCreate> = s.lazySchema(() =>
  s.object<CouponCreate>(
    {
      ...couponCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      code: s.string().check(s.minLength(1), s.maxLength(64)),
      partnerId: s.optional(s.string().check(s.pattern("^(sample_)?part_"))),
      groupId: s.optional(s.string().check(s.pattern("^(sample_)?grp_"))),
    },
    { additionalProperties: s.json() },
  ),
);
