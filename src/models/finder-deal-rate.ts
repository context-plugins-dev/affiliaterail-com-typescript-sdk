import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { type1Schema, type Type1 } from "./type1.js";

export type FinderDealRate = {
  type: Type1;
  /** Percent rates: basis points, 2000 is 20% */
  rateBps?: number | null;
  /** Fixed rates: integer minor units, 1500 is 15.00 */
  amountMinor?: number | null;
  /** Fixed rates: ISO 4217, like USD */
  currency?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealRateProperties: s.Shape<FinderDealRate> = {
  type: type1Schema,
  rateBps: s.optionalNullable(s.int()),
  amountMinor: s.optionalNullable(s.int()),
  currency: s.optionalNullable(s.string()),
  _keysMap: {
    rateBps: "rate_bps",
    amountMinor: "amount_minor",
  },
};

export const finderDealRateInternalSchema: Schema<FinderDealRate> = s.object<FinderDealRate>(
  finderDealRateProperties,
  { additionalProperties: s.json() },
);

export const finderDealRateSchema: Schema<FinderDealRate> = s.lazySchema(() =>
  s.object<FinderDealRate>(
    {
      ...finderDealRateProperties,
      currency: s.optionalNullable(s.string().check(s.minLength(3), s.maxLength(3))),
    },
    { additionalProperties: s.json() },
  ),
);
