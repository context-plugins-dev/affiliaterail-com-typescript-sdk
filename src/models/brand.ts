import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Brand = {
  name: string;
  domain: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const brandProperties: s.Shape<Brand> = {
  name: s.string(),
  domain: s.nullable(s.string()),
};

export const brandInternalSchema: Schema<Brand> = s.object<Brand>(brandProperties, {
  additionalProperties: s.json(),
});

export const brandSchema: Schema<Brand> = s.lazySchema(() =>
  s.object<Brand>(
    {
      ...brandProperties,
      name: s.string().check(s.maxLength(60)),
    },
    { additionalProperties: s.json() },
  ),
);
