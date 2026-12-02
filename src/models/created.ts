import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAffiliaterailComPayoutBatchesApiSchema,
  type StatusAffiliaterailComPayoutBatchesApi,
} from "./status-affiliaterail-com-payout-batches-api.js";

export type Created = {
  /** Prefixed id (`pyt_…`) */
  payoutId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** ISO-4217 */
  currency: string;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  amountMinor: number;
  status: StatusAffiliaterailComPayoutBatchesApi;
  reason: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createdProperties: s.Shape<Created> = {
  payoutId: s.string(),
  partnerId: s.string(),
  currency: s.string(),
  amountMinor: s.int(),
  status: statusAffiliaterailComPayoutBatchesApiSchema,
  reason: s.nullable(s.string()),
  _keysMap: {
    payoutId: "payout_id",
    partnerId: "partner_id",
    amountMinor: "amount_minor",
  },
};

export const createdInternalSchema: Schema<Created> = s.object<Created>(createdProperties, {
  additionalProperties: s.json(),
});

export const createdSchema: Schema<Created> = s.lazySchema(() =>
  s.object<Created>(
    {
      ...createdProperties,
      payoutId: s.string().check(s.pattern("^(sample_)?pyt_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
