import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kind5Schema, type Kind5 } from "./kind5.js";

export type Duration = {
  kind: Kind5;
  /** With `months`, how many */
  months?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const durationSchema: Schema<Duration> = s.object<Duration>(
  {
    kind: kind5Schema,
    months: s.optionalNullable(s.int()),
  },
  { additionalProperties: s.json() },
);
