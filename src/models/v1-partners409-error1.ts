import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerInternalSchema, partnerSchema, type Partner } from "./partner.js";

export type V1Partners409Error1 = {
  error?: Record<string, unknown>;
  existing: Partner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1Partners409Error1Properties: s.Shape<V1Partners409Error1> = {
  error: s.optional(s.record(s.string(), s.unknown())),
  existing: partnerInternalSchema,
};

export const v1Partners409Error1InternalSchema: Schema<V1Partners409Error1> = s.object<V1Partners409Error1>(
  v1Partners409Error1Properties,
  { additionalProperties: s.json() },
);

export const v1Partners409Error1Schema: Schema<V1Partners409Error1> = s.lazySchema(() =>
  s.object<V1Partners409Error1>(
    {
      ...v1Partners409Error1Properties,
      existing: partnerSchema,
    },
    { additionalProperties: s.json() },
  ),
);
