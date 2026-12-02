import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Counts = {
  enrolled: number;
  active: number;
  completed: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countsSchema: Schema<Counts> = s.object<Counts>(
  {
    enrolled: s.int(),
    active: s.int(),
    completed: s.int(),
  },
  { additionalProperties: s.json() },
);
