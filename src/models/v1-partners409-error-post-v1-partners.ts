import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerInternalSchema, partnerSchema, type Partner } from "./partner.js";

export type V1Partners409ErrorPostV1Partners = {
  error?: unknown;
  existing: Partner;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1Partners409ErrorPostV1PartnersProperties: s.Shape<V1Partners409ErrorPostV1Partners> = {
  error: s.optional(s.unknown()),
  existing: partnerInternalSchema,
};

export const v1Partners409ErrorPostV1PartnersInternalSchema: Schema<V1Partners409ErrorPostV1Partners> =
  s.object<V1Partners409ErrorPostV1Partners>(v1Partners409ErrorPostV1PartnersProperties, {
    additionalProperties: s.json(),
  });

export const v1Partners409ErrorPostV1PartnersSchema: Schema<V1Partners409ErrorPostV1Partners> = s.lazySchema(
  () =>
    s.object<V1Partners409ErrorPostV1Partners>(
      {
        ...v1Partners409ErrorPostV1PartnersProperties,
        existing: partnerSchema,
      },
      { additionalProperties: s.json() },
    ),
);
