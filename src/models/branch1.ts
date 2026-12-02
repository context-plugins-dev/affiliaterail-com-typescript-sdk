import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";
import { condition4Schema, type Condition4 } from "./unions/condition4.js";

export type Branch1 = {
  /** Prefixed id (`flb_…`) */
  id?: string;
  label?: string | null;
  /**
   * A comparison `{ field, op, value }` or a group `{ all: [...] }`, `{ any: [...] }`, `{ not: ...
   * }`. Numeric ranges are inclusive.
   */
  conditions: Condition4;
  rateType: RateType;
  rateValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const branch1Properties: s.Shape<Branch1> = {
  id: s.optional(s.string()),
  label: s.optionalNullable(s.string()),
  conditions: condition4Schema,
  rateType: rateTypeSchema,
  rateValue: s.int(),
  _keysMap: {
    rateType: "rate_type",
    rateValue: "rate_value",
  },
};

export const branch1InternalSchema: Schema<Branch1> = s.object<Branch1>(branch1Properties, {
  additionalProperties: s.json(),
});

export const branch1Schema: Schema<Branch1> = s.lazySchema(() =>
  s.object<Branch1>(
    {
      ...branch1Properties,
      id: s.optional(s.string().check(s.pattern("^(sample_)?flb_"))),
      rateValue: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
