import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** What was sent. The signature headers are worked out with the secrets live now. */
export type Request = {
  url: string;
  headers: Record<string, string>;
  body: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestSchema: Schema<Request> = s.object<Request>(
  {
    url: s.string(),
    headers: s.record(s.string(), s.string()),
    body: s.string(),
  },
  { additionalProperties: s.json() },
);
