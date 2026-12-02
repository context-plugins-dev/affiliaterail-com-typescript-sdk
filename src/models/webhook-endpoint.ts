import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEndpoint = {
  /** Prefixed id (`whe_…`) */
  id: string;
  /** @default "webhook_endpoint" */
  object?: "webhook_endpoint";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string | null;
  url: string;
  eventTypes: string[];
  enabled: boolean;
  /** Shown once, on creation */
  secret?: string;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointProperties: s.Shape<WebhookEndpoint> = {
  id: s.string(),
  object: s.defaulted(s.literal("webhook_endpoint"), "webhook_endpoint"),
  programId: s.string(),
  partnerId: s.nullable(s.string()),
  url: s.string(),
  eventTypes: s.array(s.string()),
  enabled: s.boolean(),
  secret: s.optional(s.string()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    eventTypes: "event_types",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const webhookEndpointInternalSchema: Schema<WebhookEndpoint> = s.object<WebhookEndpoint>(
  webhookEndpointProperties,
  { additionalProperties: s.json() },
);

export const webhookEndpointSchema: Schema<WebhookEndpoint> = s.lazySchema(() =>
  s.object<WebhookEndpoint>(
    {
      ...webhookEndpointProperties,
      id: s.string().check(s.pattern("^(sample_)?whe_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.nullable(s.string().check(s.pattern("^(sample_)?part_"))),
    },
    { additionalProperties: s.json() },
  ),
);
