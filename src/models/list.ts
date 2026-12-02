import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type List = {
  /** Prefixed id (`fls_…`) */
  id: string;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listProperties: s.Shape<List> = {
  id: s.string(),
  name: s.string(),
};

export const listInternalSchema: Schema<List> = s.object<List>(listProperties, {
  additionalProperties: s.json(),
});

export const listSchema: Schema<List> = s.lazySchema(() =>
  s.object<List>(
    {
      ...listProperties,
      id: s.string().check(s.pattern("^(sample_)?fls_")),
    },
    { additionalProperties: s.json() },
  ),
);
