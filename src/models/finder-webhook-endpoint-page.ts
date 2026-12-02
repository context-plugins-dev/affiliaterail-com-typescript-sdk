import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderWebhookEndpointInternalSchema,
  finderWebhookEndpointSchema,
  type FinderWebhookEndpoint,
} from "./finder-webhook-endpoint.js";

export type FinderWebhookEndpointPage = {
  data: FinderWebhookEndpoint[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookEndpointPageProperties: s.Shape<FinderWebhookEndpointPage> = {
  data: s.array(s.lazy(() => finderWebhookEndpointInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderWebhookEndpointPageInternalSchema: Schema<FinderWebhookEndpointPage> =
  s.object<FinderWebhookEndpointPage>(finderWebhookEndpointPageProperties, {
    additionalProperties: s.json(),
  });

export const finderWebhookEndpointPageSchema: Schema<FinderWebhookEndpointPage> = s.lazySchema(() =>
  s.object<FinderWebhookEndpointPage>(
    {
      ...finderWebhookEndpointPageProperties,
      data: s.array(s.lazy(() => finderWebhookEndpointSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
