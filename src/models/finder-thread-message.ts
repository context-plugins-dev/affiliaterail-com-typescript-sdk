import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

export type FinderThreadMessage = {
  id: string;
  /** @default "finder_message" */
  object?: "finder_message";
  direction: Direction;
  /**
   * How an inbound message was read: `positive`, `question`, `bounce`, `out_of_office` and so on.
   * Null for what you sent.
   */
  kind: string | null;
  subject: string | null;
  /** ISO-8601, UTC */
  occurredAt: Date;
  /**
   * True once the 30-day expiry has removed the content. The row stays so the timeline is honest.
   */
  expired: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderThreadMessageSchema: Schema<FinderThreadMessage> = s.object<FinderThreadMessage>(
  {
    id: s.string(),
    object: s.defaulted(s.literal("finder_message"), "finder_message"),
    direction: directionSchema,
    kind: s.nullable(s.string()),
    subject: s.nullable(s.string()),
    occurredAt: s.dateTime(),
    expired: s.boolean(),
    _keysMap: {
      occurredAt: "occurred_at",
    },
  },
  { additionalProperties: s.json() },
);
