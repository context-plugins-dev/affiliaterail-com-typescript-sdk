import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { condition4Schema, type Condition4 } from "./unions/condition4.js";

export type Condition1 = {
  all: Condition4[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const condition1Schema: Schema<Condition1> = s.object<Condition1>(
  {
    all: s.array(s.lazy(() => condition4Schema)),
  },
  { additionalProperties: s.json() },
);
