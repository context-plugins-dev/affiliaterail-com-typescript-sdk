import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEndpointUpdate = {
  url?: string;
  eventTypes?: string[];
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointUpdateProperties: s.Shape<WebhookEndpointUpdate> = {
  url: s.optional(s.string()),
  eventTypes: s.optional(s.array(s.string())),
  enabled: s.optional(s.boolean()),
  _keysMap: {
    eventTypes: "event_types",
  },
};

export const webhookEndpointUpdateInternalSchema: Schema<WebhookEndpointUpdate> =
  s.object<WebhookEndpointUpdate>(webhookEndpointUpdateProperties, { additionalProperties: s.json() });

export const webhookEndpointUpdateSchema: Schema<WebhookEndpointUpdate> = s.lazySchema(() =>
  s.object<WebhookEndpointUpdate>(
    {
      ...webhookEndpointUpdateProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
