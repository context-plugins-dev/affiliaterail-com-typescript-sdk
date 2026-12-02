import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestSchema, type Request } from "./request.js";
import { responseSchema, type Response } from "./response.js";
import {
  statusAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  type StatusAffiliaterailComRecruitAffiliatesWebhooksApi,
} from "./status-affiliaterail-com-recruit-affiliates-webhooks-api.js";

export type FinderWebhookDelivery = {
  /** Prefixed id (`fwd_…`) */
  id: string;
  /** @default "finder_webhook_delivery" */
  object?: "finder_webhook_delivery";
  /** Prefixed id (`fwe_…`) */
  endpointId: string;
  eventId: string;
  eventType: string;
  status: StatusAffiliaterailComRecruitAffiliatesWebhooksApi;
  attempts: number;
  /** The delivery this one replays, if it's a replay */
  replayOf: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** What was sent. The signature headers are worked out with the secrets live now. */
  request: Request;
  /** What came back. Nulls before the first try. */
  response: Response;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookDeliveryProperties: s.Shape<FinderWebhookDelivery> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_webhook_delivery"), "finder_webhook_delivery"),
  endpointId: s.string(),
  eventId: s.string(),
  eventType: s.string(),
  status: statusAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  attempts: s.int(),
  replayOf: s.nullable(s.string()),
  createdAt: s.dateTime(),
  request: requestSchema,
  response: responseSchema,
  _keysMap: {
    endpointId: "endpoint_id",
    eventId: "event_id",
    eventType: "event_type",
    replayOf: "replay_of",
    createdAt: "created_at",
  },
};

export const finderWebhookDeliveryInternalSchema: Schema<FinderWebhookDelivery> =
  s.object<FinderWebhookDelivery>(finderWebhookDeliveryProperties, { additionalProperties: s.json() });

export const finderWebhookDeliverySchema: Schema<FinderWebhookDelivery> = s.lazySchema(() =>
  s.object<FinderWebhookDelivery>(
    {
      ...finderWebhookDeliveryProperties,
      id: s.string().check(s.pattern("^(sample_)?fwd_")),
      endpointId: s.string().check(s.pattern("^(sample_)?fwe_")),
    },
    { additionalProperties: s.json() },
  ),
);
