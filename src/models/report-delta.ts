import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countDeltaSchema, type CountDelta } from "./count-delta.js";
import { moneyDeltaSchema, type MoneyDelta } from "./money-delta.js";

/** Totals against the previous period, basis points and all integers. Null when `compare=none`. */
export type ReportDelta = {
  clicks: CountDelta | null;
  leads: CountDelta | null;
  customers: CountDelta | null;
  sales: CountDelta | null;
  refunded: CountDelta | null;
  revenue: MoneyDelta;
  commissions: MoneyDelta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportDeltaSchema: Schema<ReportDelta> = s.object<ReportDelta>(
  {
    clicks: s.nullable(s.lazy(() => countDeltaSchema)),
    leads: s.nullable(s.lazy(() => countDeltaSchema)),
    customers: s.nullable(s.lazy(() => countDeltaSchema)),
    sales: s.nullable(s.lazy(() => countDeltaSchema)),
    refunded: s.nullable(s.lazy(() => countDeltaSchema)),
    revenue: moneyDeltaSchema,
    commissions: moneyDeltaSchema,
  },
  { additionalProperties: s.json() },
);
