import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RefundResult = {
  /** @default "refund" */
  object?: "refund";
  /** Prefixed id (`sale_…`) */
  saleId: string;
  voidedCommissions: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  clawbackMinor: number;
  /** ISO-4217 */
  currency: string;
  /** ISO-8601, UTC */
  refundedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const refundResultProperties: s.Shape<RefundResult> = {
  object: s.defaulted(s.literal("refund"), "refund"),
  saleId: s.string(),
  voidedCommissions: s.int(),
  clawbackMinor: s.int(),
  currency: s.string(),
  refundedAt: s.dateTime(),
  _keysMap: {
    saleId: "sale_id",
    voidedCommissions: "voided_commissions",
    clawbackMinor: "clawback_minor",
    refundedAt: "refunded_at",
  },
};

export const refundResultInternalSchema: Schema<RefundResult> = s.object<RefundResult>(
  refundResultProperties,
  { additionalProperties: s.json() },
);

export const refundResultSchema: Schema<RefundResult> = s.lazySchema(() =>
  s.object<RefundResult>(
    {
      ...refundResultProperties,
      saleId: s.string().check(s.pattern("^(sample_)?sale_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
