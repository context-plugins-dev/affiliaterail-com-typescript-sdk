import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderDealTermsInternalSchema,
  finderDealTermsSchema,
  type FinderDealTerms,
} from "./finder-deal-terms.js";
import { verdictSchema, type Verdict } from "./verdict.js";

export type FinderDealUpdate = {
  terms?: FinderDealTerms;
  verdict?: Verdict | null;
  theirAsk?: string | null;
  notes?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealUpdateProperties: s.Shape<FinderDealUpdate> = {
  terms: s.optional(s.lazy(() => finderDealTermsInternalSchema)),
  verdict: s.optionalNullable(s.lazy(() => verdictSchema)),
  theirAsk: s.optionalNullable(s.string()),
  notes: s.optionalNullable(s.string()),
  _keysMap: {
    theirAsk: "their_ask",
  },
};

export const finderDealUpdateInternalSchema: Schema<FinderDealUpdate> = s.object<FinderDealUpdate>(
  finderDealUpdateProperties,
  { additionalProperties: s.json() },
);

export const finderDealUpdateSchema: Schema<FinderDealUpdate> = s.lazySchema(() =>
  s.object<FinderDealUpdate>(
    {
      ...finderDealUpdateProperties,
      terms: s.optional(s.lazy(() => finderDealTermsSchema)),
      theirAsk: s.optionalNullable(s.string().check(s.maxLength(2000))),
      notes: s.optionalNullable(s.string().check(s.maxLength(5000))),
    },
    { additionalProperties: s.json() },
  ),
);
