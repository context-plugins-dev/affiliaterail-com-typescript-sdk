import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Competitor = {
  name: string;
  domain?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const competitorProperties: s.Shape<Competitor> = {
  name: s.string(),
  domain: s.optionalNullable(s.string()),
};

export const competitorInternalSchema: Schema<Competitor> = s.object<Competitor>(competitorProperties, {
  additionalProperties: s.json(),
});

export const competitorSchema: Schema<Competitor> = s.lazySchema(() =>
  s.object<Competitor>(
    {
      ...competitorProperties,
      name: s.string().check(s.minLength(1), s.maxLength(80)),
      domain: s.optionalNullable(s.string().check(s.maxLength(253))),
    },
    { additionalProperties: s.json() },
  ),
);
