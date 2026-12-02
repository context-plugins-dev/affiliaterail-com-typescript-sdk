import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderWebhookTestResult = {
  /** @default "finder_webhook_test" */
  object?: "finder_webhook_test";
  /** Prefixed id (`fwd_…`) */
  deliveryId: string;
  /** `delivered`, `failed`, `retry`, `skipped` or `pending`. A test is never retried. */
  outcome: string;
  responseStatus: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderWebhookTestResultProperties: s.Shape<FinderWebhookTestResult> = {
  object: s.defaulted(s.literal("finder_webhook_test"), "finder_webhook_test"),
  deliveryId: s.string(),
  outcome: s.string(),
  responseStatus: s.nullable(s.int()),
  _keysMap: {
    deliveryId: "delivery_id",
    responseStatus: "response_status",
  },
};

export const finderWebhookTestResultInternalSchema: Schema<FinderWebhookTestResult> =
  s.object<FinderWebhookTestResult>(finderWebhookTestResultProperties, { additionalProperties: s.json() });

export const finderWebhookTestResultSchema: Schema<FinderWebhookTestResult> = s.lazySchema(() =>
  s.object<FinderWebhookTestResult>(
    {
      ...finderWebhookTestResultProperties,
      deliveryId: s.string().check(s.pattern("^(sample_)?fwd_")),
    },
    { additionalProperties: s.json() },
  ),
);
