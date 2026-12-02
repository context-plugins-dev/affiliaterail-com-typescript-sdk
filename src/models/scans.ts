import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderScanInternalSchema, finderScanSchema, type FinderScan } from "./finder-scan.js";

export type Scans = {
  latest: FinderScan | null;
  active: FinderScan | null;
  /** ISO-8601, UTC */
  nextScanAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const scansProperties: s.Shape<Scans> = {
  latest: s.nullable(s.lazy(() => finderScanInternalSchema)),
  active: s.nullable(s.lazy(() => finderScanInternalSchema)),
  nextScanAt: s.nullable(s.dateTime()),
  _keysMap: {
    nextScanAt: "next_scan_at",
  },
};

export const scansInternalSchema: Schema<Scans> = s.object<Scans>(scansProperties, {
  additionalProperties: s.json(),
});

export const scansSchema: Schema<Scans> = s.lazySchema(() =>
  s.object<Scans>(
    {
      ...scansProperties,
      latest: s.nullable(s.lazy(() => finderScanSchema)),
      active: s.nullable(s.lazy(() => finderScanSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
