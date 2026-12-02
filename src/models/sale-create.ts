import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { BillingType, billingTypeSchema } from "./billing-type.js";
import { intervalSchema, type Interval } from "./interval.js";

export type SaleCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`cus_…`) */
  customerId: string;
  /** Your charge id. One charge produces at most one sale, forever. */
  externalChargeId: string;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  taxMinor?: number | null;
  /** ISO-4217 */
  currency: string;
  /** @default BillingType.Subscription */
  billingType?: BillingType;
  interval?: Interval | null;
  productId?: string | null;
  productName?: string | null;
  /** ISO-8601, UTC */
  occurredAt?: Date;
  /** Your own key/value data, stored as given */
  metadata?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const saleCreateProperties: s.Shape<SaleCreate> = {
  programId: s.string(),
  customerId: s.string(),
  externalChargeId: s.string(),
  amountMinor: s.int(),
  taxMinor: s.optionalNullable(s.int()),
  currency: s.string(),
  billingType: s.defaulted(billingTypeSchema, BillingType.Subscription),
  interval: s.optionalNullable(s.lazy(() => intervalSchema)),
  productId: s.optionalNullable(s.string()),
  productName: s.optionalNullable(s.string()),
  occurredAt: s.optional(s.dateTime()),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    programId: "program_id",
    customerId: "customer_id",
    externalChargeId: "external_charge_id",
    amountMinor: "amount_minor",
    taxMinor: "tax_minor",
    billingType: "billing_type",
    productId: "product_id",
    productName: "product_name",
    occurredAt: "occurred_at",
  },
};

export const saleCreateInternalSchema: Schema<SaleCreate> = s.object<SaleCreate>(saleCreateProperties, {
  additionalProperties: s.json(),
});

export const saleCreateSchema: Schema<SaleCreate> = s.lazySchema(() =>
  s.object<SaleCreate>(
    {
      ...saleCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      customerId: s.string().check(s.pattern("^(sample_)?cus_")),
      externalChargeId: s.string().check(s.minLength(1)),
      amountMinor: s.int().check(s.gte(0)),
      taxMinor: s.optionalNullable(s.int().check(s.gte(0))),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
