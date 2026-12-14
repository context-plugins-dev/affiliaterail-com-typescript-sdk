import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorSchema, type Processor } from "./processor.js";
import { statusRefundedSchema, type StatusRefunded } from "./status-refunded.js";
import { trackedBySchema, type TrackedBy } from "./tracked-by.js";

export type Customer = {
  /** Prefixed id (`cus_…`) */
  id: string;
  /** @default "customer" */
  object?: "customer";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Prefixed id (`ref_…`) */
  referralId: string | null;
  /** Prefixed id (`lnk_…`) */
  linkId: string | null;
  /** Prefixed id (`cpn_…`) */
  couponId: string | null;
  processor: Processor | null;
  externalCustomerId: string | null;
  externalSubscriptionId: string | null;
  email: string | null;
  name: string | null;
  identifier: string | null;
  status: StatusRefunded;
  trackedBy: TrackedBy;
  /** ISO-8601, UTC */
  leadAt: Date | null;
  /** ISO-8601, UTC */
  convertedAt: Date | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerProperties: s.Shape<Customer> = {
  id: s.string(),
  object: s.defaulted(s.literal("customer"), "customer"),
  programId: s.string(),
  partnerId: s.string(),
  referralId: s.nullable(s.string()),
  linkId: s.nullable(s.string()),
  couponId: s.nullable(s.string()),
  processor: s.nullable(s.lazy(() => processorSchema)),
  externalCustomerId: s.nullable(s.string()),
  externalSubscriptionId: s.nullable(s.string()),
  email: s.nullable(s.string()),
  name: s.nullable(s.string()),
  identifier: s.nullable(s.string()),
  status: statusRefundedSchema,
  trackedBy: trackedBySchema,
  leadAt: s.nullable(s.dateTime()),
  convertedAt: s.nullable(s.dateTime()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    referralId: "referral_id",
    linkId: "link_id",
    couponId: "coupon_id",
    externalCustomerId: "external_customer_id",
    externalSubscriptionId: "external_subscription_id",
    trackedBy: "tracked_by",
    leadAt: "lead_at",
    convertedAt: "converted_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const customerInternalSchema: Schema<Customer> = s.object<Customer>(customerProperties, {
  additionalProperties: s.json(),
});

export const customerSchema: Schema<Customer> = s.lazySchema(() =>
  s.object<Customer>(
    {
      ...customerProperties,
      id: s.string().check(s.pattern("^(sample_)?cus_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      referralId: s.nullable(s.string().check(s.pattern("^(sample_)?ref_"))),
      linkId: s.nullable(s.string().check(s.pattern("^(sample_)?lnk_"))),
      couponId: s.nullable(s.string().check(s.pattern("^(sample_)?cpn_"))),
    },
    { additionalProperties: s.json() },
  ),
);
