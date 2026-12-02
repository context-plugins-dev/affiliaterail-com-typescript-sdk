import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderWebhookReplay = {
  /** @default "finder_webhook_replay" */
  object?: "finder_webhook_replay";
  /** The new delivery */
  deliveryId: string;
  /** Prefixed id (`fwd_…`) */
  replayOf: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookReplayProperties: s.Shape<FinderWebhookReplay> = {
  object: s.defaulted(s.literal("finder_webhook_replay"), "finder_webhook_replay"),
  deliveryId: s.string(),
  replayOf: s.string(),
  _keysMap: {
    deliveryId: "delivery_id",
    replayOf: "replay_of",
  },
};

export const finderWebhookReplayInternalSchema: Schema<FinderWebhookReplay> = s.object<FinderWebhookReplay>(
  finderWebhookReplayProperties,
  { additionalProperties: s.json() },
);

export const finderWebhookReplaySchema: Schema<FinderWebhookReplay> = s.lazySchema(() =>
  s.object<FinderWebhookReplay>(
    {
      ...finderWebhookReplayProperties,
      deliveryId: s.string().check(s.pattern("^(sample_)?fwd_")),
      replayOf: s.string().check(s.pattern("^(sample_)?fwd_")),
    },
    { additionalProperties: s.json() },
  ),
);
