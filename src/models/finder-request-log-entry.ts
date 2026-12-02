import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderRequestLogEntry = {
  requestId: string;
  method: string;
  path: string;
  status: number;
  errorCode: string | null;
  durationMs: number;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderRequestLogEntrySchema: Schema<FinderRequestLogEntry> = s.object<FinderRequestLogEntry>(
  {
    requestId: s.string(),
    method: s.string(),
    path: s.string(),
    status: s.int(),
    errorCode: s.nullable(s.string()),
    durationMs: s.int(),
    createdAt: s.dateTime(),
    _keysMap: {
      requestId: "request_id",
      errorCode: "error_code",
      durationMs: "duration_ms",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
