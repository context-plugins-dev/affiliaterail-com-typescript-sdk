import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindDurationSchema, type KindDuration } from "./kind-duration.js";

export type Duration = {
  kind: KindDuration;
  /** With `months`, how many */
  months?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const durationSchema: Schema<Duration> = s.object<Duration>(
  {
    kind: kindDurationSchema,
    months: s.optionalNullable(s.int()),
  },
  { additionalProperties: s.json() },
);
