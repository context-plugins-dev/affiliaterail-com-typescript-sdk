import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartnerStats = {
  clicks: number;
  referrals: number;
  customers: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  commissionsMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  paidMinor: number;
  /** ISO-4217 */
  currency: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerStatsProperties: s.Shape<PartnerStats> = {
  clicks: s.int(),
  referrals: s.int(),
  customers: s.int(),
  commissionsMinor: s.int(),
  paidMinor: s.int(),
  currency: s.string(),
  _keysMap: {
    commissionsMinor: "commissions_minor",
    paidMinor: "paid_minor",
  },
};

export const partnerStatsInternalSchema: Schema<PartnerStats> = s.object<PartnerStats>(
  partnerStatsProperties,
  { additionalProperties: s.json() },
);

export const partnerStatsSchema: Schema<PartnerStats> = s.lazySchema(() =>
  s.object<PartnerStats>(
    {
      ...partnerStatsProperties,
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
