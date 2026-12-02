import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reason1Schema, type Reason1 } from "./reason1.js";

/**
 * Marks this person do not contact across the organization. Lifting the mark is done in the app.
 */
export type DoNotContact1 = {
  reason: Reason1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const doNotContact1Schema: Schema<DoNotContact1> = s.object<DoNotContact1>(
  {
    reason: reason1Schema,
  },
  { additionalProperties: s.json() },
);
