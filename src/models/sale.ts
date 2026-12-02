import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingTypeSchema, type BillingType } from "./billing-type.js";
import { intervalSchema, type Interval } from "./interval.js";
import { processorSchema, type Processor } from "./processor.js";

export type Sale = {
  /** Prefixed id (`sale_…`) */
  id: string;
  /** @default "sale" */
  object?: "sale";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`cus_…`) */
  customerId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  externalChargeId: string;
  externalPaymentIntentId: string | null;
  processor: Processor;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  taxMinor: number | null;
  /** ISO-4217 */
  currency: string;
  billingType: BillingType;
  interval: Interval | null;
  productId: string | null;
  productName: string | null;
  isFirstSale: boolean;
  /** ISO-8601, UTC */
  occurredAt: Date;
  /** ISO-8601, UTC */
  refundedAt: Date | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const saleProperties: s.Shape<Sale> = {
  id: s.string(),
  object: s.defaulted(s.literal("sale"), "sale"),
  programId: s.string(),
  customerId: s.string(),
  partnerId: s.string(),
  externalChargeId: s.string(),
  externalPaymentIntentId: s.nullable(s.string()),
  processor: processorSchema,
  amountMinor: s.int(),
  taxMinor: s.nullable(s.int()),
  currency: s.string(),
  billingType: billingTypeSchema,
  interval: s.nullable(s.lazy(() => intervalSchema)),
  productId: s.nullable(s.string()),
  productName: s.nullable(s.string()),
  isFirstSale: s.boolean(),
  occurredAt: s.dateTime(),
  refundedAt: s.nullable(s.dateTime()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    customerId: "customer_id",
    partnerId: "partner_id",
    externalChargeId: "external_charge_id",
    externalPaymentIntentId: "external_payment_intent_id",
    amountMinor: "amount_minor",
    taxMinor: "tax_minor",
    billingType: "billing_type",
    productId: "product_id",
    productName: "product_name",
    isFirstSale: "is_first_sale",
    occurredAt: "occurred_at",
    refundedAt: "refunded_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const saleInternalSchema: Schema<Sale> = s.object<Sale>(saleProperties, {
  additionalProperties: s.json(),
});

export const saleSchema: Schema<Sale> = s.lazySchema(() =>
  s.object<Sale>(
    {
      ...saleProperties,
      id: s.string().check(s.pattern("^(sample_)?sale_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      customerId: s.string().check(s.pattern("^(sample_)?cus_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
