import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1PartnersSsoRequest = {
  ttlSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1PartnersSsoRequestProperties: s.Shape<V1PartnersSsoRequest> = {
  ttlSeconds: s.optional(s.int()),
  _keysMap: {
    ttlSeconds: "ttl_seconds",
  },
};

export const v1PartnersSsoRequestInternalSchema: Schema<V1PartnersSsoRequest> =
  s.object<V1PartnersSsoRequest>(v1PartnersSsoRequestProperties, { additionalProperties: s.json() });

export const v1PartnersSsoRequestSchema: Schema<V1PartnersSsoRequest> = s.lazySchema(() =>
  s.object<V1PartnersSsoRequest>(
    {
      ...v1PartnersSsoRequestProperties,
      ttlSeconds: s.optional(s.int().check(s.gte(60), s.lte(86400))),
    },
    { additionalProperties: s.json() },
  ),
);
