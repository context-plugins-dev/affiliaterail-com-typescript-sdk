import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1WebhookDeliveriesReplayResponse = {
  /** @default "webhook_replay" */
  object?: "webhook_replay";
  /** The new pending delivery */
  deliveryId: string;
  replayOf: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1WebhookDeliveriesReplayResponseSchema: Schema<V1WebhookDeliveriesReplayResponse> =
  s.object<V1WebhookDeliveriesReplayResponse>(
    {
      object: s.defaulted(s.literal("webhook_replay"), "webhook_replay"),
      deliveryId: s.string(),
      replayOf: s.string(),
      _keysMap: {
        deliveryId: "delivery_id",
        replayOf: "replay_of",
      },
    },
    { additionalProperties: s.json() },
  );
