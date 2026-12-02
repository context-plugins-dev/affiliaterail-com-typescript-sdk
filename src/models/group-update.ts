import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupUpdate = {
  name?: string;
  description?: string | null;
  landingUrl?: string | null;
  isPrivate?: boolean;
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupUpdateProperties: s.Shape<GroupUpdate> = {
  name: s.optional(s.string()),
  description: s.optionalNullable(s.string()),
  landingUrl: s.optionalNullable(s.string()),
  isPrivate: s.optional(s.boolean()),
  isDefault: s.optional(s.boolean()),
  _keysMap: {
    landingUrl: "landing_url",
    isPrivate: "is_private",
    isDefault: "is_default",
  },
};

export const groupUpdateInternalSchema: Schema<GroupUpdate> = s.object<GroupUpdate>(groupUpdateProperties, {
  additionalProperties: s.json(),
});

export const groupUpdateSchema: Schema<GroupUpdate> = s.lazySchema(() =>
  s.object<GroupUpdate>(
    {
      ...groupUpdateProperties,
      name: s.optional(s.string().check(s.minLength(1))),
      landingUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
