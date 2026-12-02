import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderDealTermsInternalSchema,
  finderDealTermsSchema,
  type FinderDealTerms,
} from "./finder-deal-terms.js";

export type FinderDealVersion = {
  version: number;
  terms: FinderDealTerms | null;
  termsSummary: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealVersionProperties: s.Shape<FinderDealVersion> = {
  version: s.int(),
  terms: s.nullable(s.lazy(() => finderDealTermsInternalSchema)),
  termsSummary: s.nullable(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    termsSummary: "terms_summary",
    createdAt: "created_at",
  },
};

export const finderDealVersionInternalSchema: Schema<FinderDealVersion> = s.object<FinderDealVersion>(
  finderDealVersionProperties,
  { additionalProperties: s.json() },
);

export const finderDealVersionSchema: Schema<FinderDealVersion> = s.lazySchema(() =>
  s.object<FinderDealVersion>(
    {
      ...finderDealVersionProperties,
      terms: s.nullable(s.lazy(() => finderDealTermsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
