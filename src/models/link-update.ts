import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkUpdate = {
  destinationUrl?: string;
  label?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkUpdateProperties: s.Shape<LinkUpdate> = {
  destinationUrl: s.optional(s.string()),
  label: s.optionalNullable(s.string()),
  _keysMap: {
    destinationUrl: "destination_url",
  },
};

export const linkUpdateInternalSchema: Schema<LinkUpdate> = s.object<LinkUpdate>(linkUpdateProperties, {
  additionalProperties: s.json(),
});

export const linkUpdateSchema: Schema<LinkUpdate> = s.lazySchema(() =>
  s.object<LinkUpdate>(
    {
      ...linkUpdateProperties,
      destinationUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
