import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1WebhookEndpointsPingRequest = {
  /** Any type from the event catalogue. Defaults to `sale.created`. */
  eventType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1WebhookEndpointsPingRequestSchema: Schema<V1WebhookEndpointsPingRequest> =
  s.object<V1WebhookEndpointsPingRequest>(
    {
      eventType: s.optional(s.string()),
      _keysMap: {
        eventType: "event_type",
      },
    },
    { additionalProperties: s.json() },
  );
