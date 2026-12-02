import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statsSchema, type Stats } from "./stats.js";

export type Coupon = {
  /** Prefixed id (`cpn_…`) */
  id: string;
  /** @default "coupon" */
  object?: "coupon";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string | null;
  /** Prefixed id (`grp_…`) */
  groupId: string | null;
  code: string;
  /** The processor's own promotion id, and the only thing a sale is matched on */
  externalId: string | null;
  stats?: Stats;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const couponProperties: s.Shape<Coupon> = {
  id: s.string(),
  object: s.defaulted(s.literal("coupon"), "coupon"),
  programId: s.string(),
  partnerId: s.nullable(s.string()),
  groupId: s.nullable(s.string()),
  code: s.string(),
  externalId: s.nullable(s.string()),
  stats: s.optional(s.lazy(() => statsSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    groupId: "group_id",
    externalId: "external_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const couponInternalSchema: Schema<Coupon> = s.object<Coupon>(couponProperties, {
  additionalProperties: s.json(),
});

export const couponSchema: Schema<Coupon> = s.lazySchema(() =>
  s.object<Coupon>(
    {
      ...couponProperties,
      id: s.string().check(s.pattern("^(sample_)?cpn_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.nullable(s.string().check(s.pattern("^(sample_)?part_"))),
      groupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
    },
    { additionalProperties: s.json() },
  ),
);
