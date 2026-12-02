import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { excludedSchema, type Excluded } from "./excluded.js";
import { sourceSchema, type Source } from "./source.js";

export type Audience = {
  source: Source;
  /** ISO-8601, UTC */
  checkedAt: Date | null;
  included: number;
  excluded: Excluded;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audienceSchema: Schema<Audience> = s.object<Audience>(
  {
    source: sourceSchema,
    checkedAt: s.nullable(s.dateTime()),
    included: s.int(),
    excluded: excludedSchema,
    _keysMap: {
      checkedAt: "checked_at",
    },
  },
  { additionalProperties: s.json() },
);
