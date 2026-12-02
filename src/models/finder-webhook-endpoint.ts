import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  type KindAffiliaterailComRecruitAffiliatesWebhooksApi,
} from "./kind-affiliaterail-com-recruit-affiliates-webhooks-api.js";

export type FinderWebhookEndpoint = {
  /** Prefixed id (`fwe_…`) */
  id: string;
  /** @default "finder_webhook_endpoint" */
  object?: "finder_webhook_endpoint";
  url: string;
  /** `slack` sends a Slack message to a Slack incoming webhook address instead of signed JSON */
  kind: KindAffiliaterailComRecruitAffiliatesWebhooksApi;
  /** The events this endpoint gets. Empty means every event. */
  eventTypes: string[];
  enabled: boolean;
  /** false for a test endpoint, which only gets test events */
  livemode: boolean;
  /** After a rotation, when the old secret stops signing. Null when only one secret is live. */
  previousSecretExpiresAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookEndpointProperties: s.Shape<FinderWebhookEndpoint> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_webhook_endpoint"), "finder_webhook_endpoint"),
  url: s.string(),
  kind: kindAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  eventTypes: s.array(s.string()),
  enabled: s.boolean(),
  livemode: s.boolean(),
  previousSecretExpiresAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  _keysMap: {
    eventTypes: "event_types",
    previousSecretExpiresAt: "previous_secret_expires_at",
    createdAt: "created_at",
  },
};

export const finderWebhookEndpointInternalSchema: Schema<FinderWebhookEndpoint> =
  s.object<FinderWebhookEndpoint>(finderWebhookEndpointProperties, { additionalProperties: s.json() });

export const finderWebhookEndpointSchema: Schema<FinderWebhookEndpoint> = s.lazySchema(() =>
  s.object<FinderWebhookEndpoint>(
    {
      ...finderWebhookEndpointProperties,
      id: s.string().check(s.pattern("^(sample_)?fwe_")),
    },
    { additionalProperties: s.json() },
  ),
);
