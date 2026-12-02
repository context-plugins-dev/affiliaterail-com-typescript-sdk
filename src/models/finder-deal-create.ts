import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderDealTermsInternalSchema,
  finderDealTermsSchema,
  type FinderDealTerms,
} from "./finder-deal-terms.js";

export type FinderDealCreate = {
  /** A saved prospect. The deal starts from the brand's default offer. */
  prospectId: string;
  terms?: FinderDealTerms;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealCreateProperties: s.Shape<FinderDealCreate> = {
  prospectId: s.string(),
  terms: s.optional(s.lazy(() => finderDealTermsInternalSchema)),
  _keysMap: {
    prospectId: "prospect_id",
  },
};

export const finderDealCreateInternalSchema: Schema<FinderDealCreate> = s.object<FinderDealCreate>(
  finderDealCreateProperties,
  { additionalProperties: s.json() },
);

export const finderDealCreateSchema: Schema<FinderDealCreate> = s.lazySchema(() =>
  s.object<FinderDealCreate>(
    {
      ...finderDealCreateProperties,
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
      terms: s.optional(s.lazy(() => finderDealTermsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
