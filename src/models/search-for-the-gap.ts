import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Set when under 10 match and the question had a topic: pass it to `POST /searches` to look for
 * more. Asking never starts a search
 */
export type SearchForTheGap = {
  /** @default "topic" */
  type?: "topic";
  seed: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchForTheGapSchema: Schema<SearchForTheGap> = s.object<SearchForTheGap>(
  {
    type: s.defaulted(s.literal("topic"), "topic"),
    seed: s.string(),
  },
  { additionalProperties: s.json() },
);
