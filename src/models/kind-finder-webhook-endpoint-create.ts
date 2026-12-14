import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindFinderWebhookEndpointCreate = {
  Webhook: "webhook",
  Slack: "slack",
} as const;
export type KindFinderWebhookEndpointCreate =
  | (typeof KindFinderWebhookEndpointCreate)[keyof typeof KindFinderWebhookEndpointCreate]
  | (string & {});

export const kindFinderWebhookEndpointCreateSchema: EnumSchema<KindFinderWebhookEndpointCreate> =
  s.enumOf<KindFinderWebhookEndpointCreate>(KindFinderWebhookEndpointCreate);
