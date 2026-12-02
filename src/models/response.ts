import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** What came back. Nulls before the first try. */
export type Response = {
  status: number | null;
  body: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseSchema: Schema<Response> = s.object<Response>(
  {
    status: s.nullable(s.int()),
    body: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
