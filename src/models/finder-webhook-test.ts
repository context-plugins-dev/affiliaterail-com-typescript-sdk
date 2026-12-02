import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderWebhookTest = {
  /**
   * Any event from the catalogue. Defaults to the endpoint's first event, or `search.completed`.
   */
  eventType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderWebhookTestSchema: Schema<FinderWebhookTest> = s.object<FinderWebhookTest>(
  {
    eventType: s.optional(s.string()),
    _keysMap: {
      eventType: "event_type",
    },
  },
  { additionalProperties: s.json() },
);
