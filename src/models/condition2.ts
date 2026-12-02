import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { condition4Schema, type Condition4 } from "./unions/condition4.js";

export type Condition2 = {
  any: Condition4[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const condition2Schema: Schema<Condition2> = s.object<Condition2>(
  {
    any: s.array(s.lazy(() => condition4Schema)),
  },
  { additionalProperties: s.json() },
);
