import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommissionCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  /** ISO-4217 */
  currency?: string;
  /** Prefixed id (`cus_…`) */
  customerId?: string;
  /** Prefixed id (`sale_…`) */
  saleId?: string;
  /** Why this commission exists; written to the audit log */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commissionCreateProperties: s.Shape<CommissionCreate> = {
  programId: s.string(),
  partnerId: s.string(),
  amountMinor: s.int(),
  currency: s.optional(s.string()),
  customerId: s.optional(s.string()),
  saleId: s.optional(s.string()),
  reason: s.string(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    amountMinor: "amount_minor",
    customerId: "customer_id",
    saleId: "sale_id",
  },
};

export const commissionCreateInternalSchema: Schema<CommissionCreate> = s.object<CommissionCreate>(
  commissionCreateProperties,
  { additionalProperties: s.json() },
);

export const commissionCreateSchema: Schema<CommissionCreate> = s.lazySchema(() =>
  s.object<CommissionCreate>(
    {
      ...commissionCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      amountMinor: s.int().check(s.gte(1)),
      currency: s.optional(s.string().check(s.minLength(3), s.maxLength(3))),
      customerId: s.optional(s.string().check(s.pattern("^(sample_)?cus_"))),
      saleId: s.optional(s.string().check(s.pattern("^(sample_)?sale_"))),
      reason: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
