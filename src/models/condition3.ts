import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { condition4Schema, type Condition4 } from "./unions/condition4.js";

export type Condition3 = {
  /**
   * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
   * }`. Numeric ranges are inclusive.
   */
  not: Condition4;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const condition3Schema: Schema<Condition3> = s.object<Condition3>(
  {
    not: condition4Schema,
  },
  { additionalProperties: s.json() },
);
