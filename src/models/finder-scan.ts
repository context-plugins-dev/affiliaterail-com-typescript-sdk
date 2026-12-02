import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderScan = {
  /** Prefixed id (`fsc_…`) */
  id: string;
  /** @default "finder_scan" */
  object?: "finder_scan";
  trigger: string;
  state: string;
  found: number;
  error: string | null;
  /** ISO-8601, UTC */
  startedAt: Date | null;
  /** ISO-8601, UTC */
  finishedAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderScanProperties: s.Shape<FinderScan> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_scan"), "finder_scan"),
  trigger: s.string(),
  state: s.string(),
  found: s.int(),
  error: s.nullable(s.string()),
  startedAt: s.nullable(s.dateTime()),
  finishedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  _keysMap: {
    startedAt: "started_at",
    finishedAt: "finished_at",
    createdAt: "created_at",
  },
};

export const finderScanInternalSchema: Schema<FinderScan> = s.object<FinderScan>(finderScanProperties, {
  additionalProperties: s.json(),
});

export const finderScanSchema: Schema<FinderScan> = s.lazySchema(() =>
  s.object<FinderScan>(
    {
      ...finderScanProperties,
      id: s.string().check(s.pattern("^(sample_)?fsc_")),
    },
    { additionalProperties: s.json() },
  ),
);
