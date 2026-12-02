import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { drillDownConfigSchema, type DrillDownConfig } from "./drill-down-config.js";
import { reportDeltaSchema, type ReportDelta } from "./report-delta.js";
import { reportPeriodSchema, type ReportPeriod } from "./report-period.js";
import { reportRowSchema, type ReportRow } from "./report-row.js";

export type Report = {
  /** @default "report" */
  object?: "report";
  dimension: Dimension;
  /** ISO-4217 */
  currency: string;
  /** ISO-8601, UTC */
  from: Date;
  /** ISO-8601, UTC */
  to: Date;
  rows: ReportRow[];
  totals: ReportRow;
  /**
   * The window of the same length immediately before `from`, in the same response, so no chart
   * needs a second round trip. Null when `compare=none`.
   */
  previousPeriod: ReportPeriod | null;
  /**
   * Totals against the previous period, basis points and all integers. Null when `compare=none`.
   */
  delta: ReportDelta | null;
  /** How a row's `key` becomes a filter on the report and list endpoints */
  drillDownConfig: DrillDownConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportProperties: s.Shape<Report> = {
  object: s.defaulted(s.literal("report"), "report"),
  dimension: dimensionSchema,
  currency: s.string(),
  from: s.dateTime(),
  to: s.dateTime(),
  rows: s.array(s.lazy(() => reportRowSchema)),
  totals: reportRowSchema,
  previousPeriod: s.nullable(s.lazy(() => reportPeriodSchema)),
  delta: s.nullable(s.lazy(() => reportDeltaSchema)),
  drillDownConfig: drillDownConfigSchema,
  _keysMap: {
    previousPeriod: "previous_period",
    drillDownConfig: "drill_down_config",
  },
};

export const reportInternalSchema: Schema<Report> = s.object<Report>(reportProperties, {
  additionalProperties: s.json(),
});

export const reportSchema: Schema<Report> = s.lazySchema(() =>
  s.object<Report>(
    {
      ...reportProperties,
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
