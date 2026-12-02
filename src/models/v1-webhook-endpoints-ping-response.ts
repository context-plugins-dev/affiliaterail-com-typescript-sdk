import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1WebhookEndpointsPingResponse = {
  /** @default "webhook_ping" */
  object?: "webhook_ping";
  deliveryId: string;
  outcome: string;
  responseStatus: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1WebhookEndpointsPingResponseSchema: Schema<V1WebhookEndpointsPingResponse> =
  s.object<V1WebhookEndpointsPingResponse>(
    {
      object: s.defaulted(s.literal("webhook_ping"), "webhook_ping"),
      deliveryId: s.string(),
      outcome: s.string(),
      responseStatus: s.nullable(s.int()),
      _keysMap: {
        deliveryId: "delivery_id",
        responseStatus: "response_status",
      },
    },
    { additionalProperties: s.json() },
  );
