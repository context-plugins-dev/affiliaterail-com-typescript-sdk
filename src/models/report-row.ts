import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportRow = {
  /** The grouping value: an id, a product name, an ISO day, or `direct`. Null is "none". */
  key: string | null;
  label: string;
  clicks: number | null;
  leads: number | null;
  customers: number;
  sales: number;
  refunded: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  revenueMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  commissionsMinor: number;
  /** customers / clicks in basis points; null with no clicks */
  conversionBps: number | null;
  refundBps: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportRowSchema: Schema<ReportRow> = s.object<ReportRow>(
  {
    key: s.nullable(s.string()),
    label: s.string(),
    clicks: s.nullable(s.int()),
    leads: s.nullable(s.int()),
    customers: s.int(),
    sales: s.int(),
    refunded: s.int(),
    revenueMinor: s.int(),
    commissionsMinor: s.int(),
    conversionBps: s.nullable(s.int()),
    refundBps: s.nullable(s.int()),
    _keysMap: {
      revenueMinor: "revenue_minor",
      commissionsMinor: "commissions_minor",
      conversionBps: "conversion_bps",
      refundBps: "refund_bps",
    },
  },
  { additionalProperties: s.json() },
);
