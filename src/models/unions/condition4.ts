import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { conditionSchema, type Condition } from "../condition.js";
import { condition1Schema, type Condition1 } from "../condition1.js";
import { condition2Schema, type Condition2 } from "../condition2.js";
import { condition3Schema, type Condition3 } from "../condition3.js";

/**
 * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
 * }`. Numeric ranges are inclusive.
 */
export type Condition4 = Condition | Condition1 | Condition2 | Condition3;

export const condition4Schema: Schema<Condition4> = s.of<Condition4>(
  s.union([
    s.lazy(() => conditionSchema),
    s.lazy(() => condition1Schema),
    s.lazy(() => condition2Schema),
    s.lazy(() => condition3Schema),
  ]),
);
