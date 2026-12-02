import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderCompetitor = {
  name: string;
  domain: string | null;
  /** How many prospects name this competitor, measured by a scan. Null until one has run. */
  count: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderCompetitorSchema: Schema<FinderCompetitor> = s.object<FinderCompetitor>(
  {
    name: s.string(),
    domain: s.nullable(s.string()),
    count: s.nullable(s.int()),
  },
  { additionalProperties: s.json() },
);
