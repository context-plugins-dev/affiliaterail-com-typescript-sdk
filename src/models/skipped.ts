import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Skipped = {
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** ISO-4217 */
  currency: string;
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const skippedProperties: s.Shape<Skipped> = {
  partnerId: s.string(),
  currency: s.string(),
  status: s.string(),
  _keysMap: {
    partnerId: "partner_id",
  },
};

export const skippedInternalSchema: Schema<Skipped> = s.object<Skipped>(skippedProperties, {
  additionalProperties: s.json(),
});

export const skippedSchema: Schema<Skipped> = s.lazySchema(() =>
  s.object<Skipped>(
    {
      ...skippedProperties,
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
