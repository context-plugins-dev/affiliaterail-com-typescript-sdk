import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderWebhookDeleted = {
  /** Prefixed id (`fwe_…`) */
  id: string;
  /** @default "finder_webhook_endpoint" */
  object?: "finder_webhook_endpoint";
  /** @default "True" */
  deleted?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookDeletedProperties: s.Shape<FinderWebhookDeleted> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_webhook_endpoint"), "finder_webhook_endpoint"),
  deleted: s.defaulted(s.literal("True"), "True"),
};

export const finderWebhookDeletedInternalSchema: Schema<FinderWebhookDeleted> =
  s.object<FinderWebhookDeleted>(finderWebhookDeletedProperties, { additionalProperties: s.json() });

export const finderWebhookDeletedSchema: Schema<FinderWebhookDeleted> = s.lazySchema(() =>
  s.object<FinderWebhookDeleted>(
    {
      ...finderWebhookDeletedProperties,
      id: s.string().check(s.pattern("^(sample_)?fwe_")),
    },
    { additionalProperties: s.json() },
  ),
);
