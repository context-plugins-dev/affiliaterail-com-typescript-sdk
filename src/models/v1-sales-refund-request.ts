import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SalesRefundRequest = {
  refundedAt?: Date;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SalesRefundRequestSchema: Schema<V1SalesRefundRequest> = s.object<V1SalesRefundRequest>(
  {
    refundedAt: s.optional(s.dateTime()),
    reason: s.optional(s.string()),
    _keysMap: {
      refundedAt: "refunded_at",
    },
  },
  { additionalProperties: s.json() },
);
