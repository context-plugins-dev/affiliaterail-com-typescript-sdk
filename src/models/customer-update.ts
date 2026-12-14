import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCustomerUpdateSchema, type StatusCustomerUpdate } from "./status-customer-update.js";

export type CustomerUpdate = {
  email?: string | null;
  name?: string | null;
  identifier?: string | null;
  /** `refunded` is written by the refund itself */
  status?: StatusCustomerUpdate;
  /** Reassign; recorded as manual attribution */
  partnerId?: string;
  /** Your own key/value data, stored as given */
  metadata?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerUpdateProperties: s.Shape<CustomerUpdate> = {
  email: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  identifier: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => statusCustomerUpdateSchema)),
  partnerId: s.optional(s.string()),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    partnerId: "partner_id",
  },
};

export const customerUpdateInternalSchema: Schema<CustomerUpdate> = s.object<CustomerUpdate>(
  customerUpdateProperties,
  { additionalProperties: s.json() },
);

export const customerUpdateSchema: Schema<CustomerUpdate> = s.lazySchema(() =>
  s.object<CustomerUpdate>(
    {
      ...customerUpdateProperties,
      email: s.optionalNullable(s.string().check(s.email())),
      partnerId: s.optional(s.string().check(s.pattern("^(sample_)?part_"))),
    },
    { additionalProperties: s.json() },
  ),
);
