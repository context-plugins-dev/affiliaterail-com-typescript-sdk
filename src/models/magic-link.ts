import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MagicLink = {
  /** @default "magic_link" */
  object?: "magic_link";
  /** Prefixed id (`part_…`) */
  partnerId: string;
  url: string;
  /** ISO-8601, UTC */
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const magicLinkProperties: s.Shape<MagicLink> = {
  object: s.defaulted(s.literal("magic_link"), "magic_link"),
  partnerId: s.string(),
  url: s.string(),
  expiresAt: s.dateTime(),
  _keysMap: {
    partnerId: "partner_id",
    expiresAt: "expires_at",
  },
};

export const magicLinkInternalSchema: Schema<MagicLink> = s.object<MagicLink>(magicLinkProperties, {
  additionalProperties: s.json(),
});

export const magicLinkSchema: Schema<MagicLink> = s.lazySchema(() =>
  s.object<MagicLink>(
    {
      ...magicLinkProperties,
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
