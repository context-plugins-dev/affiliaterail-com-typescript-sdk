import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportRowSchema, type ReportRow } from "./report-row.js";

/**
 * The window of the same length immediately before `from`, in the same response, so no chart needs
 * a second round trip. Null when `compare=none`.
 */
export type ReportPeriod = {
  /** ISO-8601, UTC */
  from: Date;
  /** ISO-8601, UTC */
  to: Date;
  rows: ReportRow[];
  totals: ReportRow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportPeriodSchema: Schema<ReportPeriod> = s.object<ReportPeriod>(
  {
    from: s.dateTime(),
    to: s.dateTime(),
    rows: s.array(s.lazy(() => reportRowSchema)),
    totals: reportRowSchema,
  },
  { additionalProperties: s.json() },
);
