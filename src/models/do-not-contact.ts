import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DoNotContact = {
  reason: string;
  at: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const doNotContactSchema: Schema<DoNotContact> = s.object<DoNotContact>(
  {
    reason: s.string(),
    at: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
