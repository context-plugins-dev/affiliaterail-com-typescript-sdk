import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rejected = {
  line: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectedSchema: Schema<Rejected> = s.object<Rejected>(
  {
    line: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
