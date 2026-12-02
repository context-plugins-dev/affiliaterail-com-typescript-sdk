import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProgramStats = {
  partners: number;
  activePartners: number;
  clicks: number;
  referrals: number;
  customers: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  salesMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  commissionsMinor: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const programStatsSchema: Schema<ProgramStats> = s.object<ProgramStats>(
  {
    partners: s.int(),
    activePartners: s.int(),
    clicks: s.int(),
    referrals: s.int(),
    customers: s.int(),
    salesMinor: s.int(),
    commissionsMinor: s.int(),
    _keysMap: {
      activePartners: "active_partners",
      salesMinor: "sales_minor",
      commissionsMinor: "commissions_minor",
    },
  },
  { additionalProperties: s.json() },
);
