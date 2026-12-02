import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderWebhookDeliveryInternalSchema,
  finderWebhookDeliverySchema,
  type FinderWebhookDelivery,
} from "./finder-webhook-delivery.js";

export type FinderWebhookDeliveryPage = {
  data: FinderWebhookDelivery[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookDeliveryPageProperties: s.Shape<FinderWebhookDeliveryPage> = {
  data: s.array(s.lazy(() => finderWebhookDeliveryInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderWebhookDeliveryPageInternalSchema: Schema<FinderWebhookDeliveryPage> =
  s.object<FinderWebhookDeliveryPage>(finderWebhookDeliveryPageProperties, {
    additionalProperties: s.json(),
  });

export const finderWebhookDeliveryPageSchema: Schema<FinderWebhookDeliveryPage> = s.lazySchema(() =>
  s.object<FinderWebhookDeliveryPage>(
    {
      ...finderWebhookDeliveryPageProperties,
      data: s.array(s.lazy(() => finderWebhookDeliverySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
