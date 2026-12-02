import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagUpdate = {
  name?: string;
  color?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagUpdateProperties: s.Shape<TagUpdate> = {
  name: s.optional(s.string()),
  color: s.optional(s.string()),
};

export const tagUpdateInternalSchema: Schema<TagUpdate> = s.object<TagUpdate>(tagUpdateProperties, {
  additionalProperties: s.json(),
});

export const tagUpdateSchema: Schema<TagUpdate> = s.lazySchema(() =>
  s.object<TagUpdate>(
    {
      ...tagUpdateProperties,
      name: s.optional(s.string().check(s.minLength(1))),
      color: s.optional(s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
