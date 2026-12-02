import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookEndpointCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  url: string;
  /** Empty means every event */
  eventTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointCreateProperties: s.Shape<WebhookEndpointCreate> = {
  programId: s.string(),
  url: s.string(),
  eventTypes: s.optional(s.array(s.string())),
  _keysMap: {
    programId: "program_id",
    eventTypes: "event_types",
  },
};

export const webhookEndpointCreateInternalSchema: Schema<WebhookEndpointCreate> =
  s.object<WebhookEndpointCreate>(webhookEndpointCreateProperties, { additionalProperties: s.json() });

export const webhookEndpointCreateSchema: Schema<WebhookEndpointCreate> = s.lazySchema(() =>
  s.object<WebhookEndpointCreate>(
    {
      ...webhookEndpointCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
