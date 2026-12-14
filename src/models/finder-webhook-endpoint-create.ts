import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  KindFinderWebhookEndpointCreate,
  kindFinderWebhookEndpointCreateSchema,
} from "./kind-finder-webhook-endpoint-create.js";

export type FinderWebhookEndpointCreate = {
  /** A public https:// address */
  url: string;
  /** @default KindFinderWebhookEndpointCreate.Webhook */
  kind?: KindFinderWebhookEndpointCreate;
  /** Event names from the catalogue on the webhooks docs page. Leave empty for every event. */
  eventTypes?: string[];
  /** false makes a test endpoint @default true */
  livemode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookEndpointCreateProperties: s.Shape<FinderWebhookEndpointCreate> = {
  url: s.string(),
  kind: s.defaulted(kindFinderWebhookEndpointCreateSchema, KindFinderWebhookEndpointCreate.Webhook),
  eventTypes: s.optional(s.array(s.string())),
  livemode: s.defaulted(s.boolean(), true),
  _keysMap: {
    eventTypes: "event_types",
  },
};

export const finderWebhookEndpointCreateInternalSchema: Schema<FinderWebhookEndpointCreate> =
  s.object<FinderWebhookEndpointCreate>(finderWebhookEndpointCreateProperties, {
    additionalProperties: s.json(),
  });

export const finderWebhookEndpointCreateSchema: Schema<FinderWebhookEndpointCreate> = s.lazySchema(() =>
  s.object<FinderWebhookEndpointCreate>(
    {
      ...finderWebhookEndpointCreateProperties,
      url: s.string().check(s.minLength(1), s.maxLength(2048)),
      eventTypes: s.optional(s.array(s.string()).check(s.maxLength(100))),
    },
    { additionalProperties: s.json() },
  ),
);
