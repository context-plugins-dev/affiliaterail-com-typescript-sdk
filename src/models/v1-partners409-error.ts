import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerInternalSchema, partnerSchema, type Partner } from "./partner.js";

export type V1Partners409Error = {
  error?: Record<string, unknown>;
  existing: Partner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1Partners409ErrorProperties: s.Shape<V1Partners409Error> = {
  error: s.optional(s.record(s.string(), s.unknown())),
  existing: partnerInternalSchema,
};

export const v1Partners409ErrorInternalSchema: Schema<V1Partners409Error> = s.object<V1Partners409Error>(
  v1Partners409ErrorProperties,
  { additionalProperties: s.json() },
);

export const v1Partners409ErrorSchema: Schema<V1Partners409Error> = s.lazySchema(() =>
  s.object<V1Partners409Error>(
    {
      ...v1Partners409ErrorProperties,
      existing: partnerSchema,
    },
    { additionalProperties: s.json() },
  ),
);
