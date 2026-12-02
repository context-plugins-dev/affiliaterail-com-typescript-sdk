import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderDealRateInternalSchema,
  finderDealRateSchema,
  type FinderDealRate,
} from "./finder-deal-rate.js";

export type Tier = {
  afterCustomers: number;
  rate: FinderDealRate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tierProperties: s.Shape<Tier> = {
  afterCustomers: s.int(),
  rate: finderDealRateInternalSchema,
  _keysMap: {
    afterCustomers: "after_customers",
  },
};

export const tierInternalSchema: Schema<Tier> = s.object<Tier>(tierProperties, {
  additionalProperties: s.json(),
});

export const tierSchema: Schema<Tier> = s.lazySchema(() =>
  s.object<Tier>(
    {
      ...tierProperties,
      rate: finderDealRateSchema,
    },
    { additionalProperties: s.json() },
  ),
);
