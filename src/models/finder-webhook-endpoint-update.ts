import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderWebhookEndpointUpdate = {
  /** false stops deliveries until you turn it back on */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderWebhookEndpointUpdateSchema: Schema<FinderWebhookEndpointUpdate> =
  s.object<FinderWebhookEndpointUpdate>(
    {
      enabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
