import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datumSchema, type Datum } from "./datum.js";

export type V1WebhookEventsResponse = {
  data: Datum[];
  hasMore: boolean;
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1WebhookEventsResponseSchema: Schema<V1WebhookEventsResponse> =
  s.object<V1WebhookEventsResponse>(
    {
      data: s.array(s.lazy(() => datumSchema)),
      hasMore: s.boolean(),
      totalCount: s.int(),
      _keysMap: {
        hasMore: "has_more",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
