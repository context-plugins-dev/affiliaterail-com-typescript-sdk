import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Datum = {
  type: string;
  description: string;
  example?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datumSchema: Schema<Datum> = s.object<Datum>(
  {
    type: s.string(),
    description: s.string(),
    example: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
