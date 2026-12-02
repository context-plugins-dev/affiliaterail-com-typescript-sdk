import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1WebhookEndpointsDeliveriesResponse = {
  data: Record<string, unknown>[];
  hasMore: boolean;
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1WebhookEndpointsDeliveriesResponseSchema: Schema<V1WebhookEndpointsDeliveriesResponse> =
  s.object<V1WebhookEndpointsDeliveriesResponse>(
    {
      data: s.array(s.record(s.string(), s.unknown())),
      hasMore: s.boolean(),
      totalCount: s.int(),
      _keysMap: {
        hasMore: "has_more",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
