import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type WebhookEndpointList = {
  data: WebhookEndpoint[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointListProperties: s.Shape<WebhookEndpointList> = {
  data: s.array(s.lazy(() => webhookEndpointInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const webhookEndpointListInternalSchema: Schema<WebhookEndpointList> = s.object<WebhookEndpointList>(
  webhookEndpointListProperties,
  { additionalProperties: s.json() },
);

export const webhookEndpointListSchema: Schema<WebhookEndpointList> = s.lazySchema(() =>
  s.object<WebhookEndpointList>(
    {
      ...webhookEndpointListProperties,
      data: s.array(s.lazy(() => webhookEndpointSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
