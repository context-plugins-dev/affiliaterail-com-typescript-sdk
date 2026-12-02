import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayoutMarkPaid = {
  /** ISO-8601, UTC */
  paidAt?: Date;
  /** Your reference from the payout method you paid through */
  externalId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const payoutMarkPaidSchema: Schema<PayoutMarkPaid> = s.object<PayoutMarkPaid>(
  {
    paidAt: s.optional(s.dateTime()),
    externalId: s.optional(s.string()),
    _keysMap: {
      paidAt: "paid_at",
      externalId: "external_id",
    },
  },
  { additionalProperties: s.json() },
);
