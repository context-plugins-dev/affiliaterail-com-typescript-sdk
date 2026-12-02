import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Deal = {
  /** Prefixed id (`fdl_…`) */
  id: string;
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dealProperties: s.Shape<Deal> = {
  id: s.string(),
  status: s.string(),
};

export const dealInternalSchema: Schema<Deal> = s.object<Deal>(dealProperties, {
  additionalProperties: s.json(),
});

export const dealSchema: Schema<Deal> = s.lazySchema(() =>
  s.object<Deal>(
    {
      ...dealProperties,
      id: s.string().check(s.pattern("^(sample_)?fdl_")),
    },
    { additionalProperties: s.json() },
  ),
);
