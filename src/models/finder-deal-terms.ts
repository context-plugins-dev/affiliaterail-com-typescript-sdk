import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationSchema, type Duration } from "./duration.js";
import {
  finderDealRateInternalSchema,
  finderDealRateSchema,
  type FinderDealRate,
} from "./finder-deal-rate.js";
import { tierInternalSchema, tierSchema, type Tier } from "./tier.js";

export type FinderDealTerms = {
  rate: FinderDealRate;
  duration: Duration;
  /** Step-ups by customers referred. At most 5. */
  tiers?: Tier[];
  bonusNote?: string | null;
  giftingNote?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealTermsProperties: s.Shape<FinderDealTerms> = {
  rate: finderDealRateInternalSchema,
  duration: durationSchema,
  tiers: s.optional(s.array(s.lazy(() => tierInternalSchema))),
  bonusNote: s.optionalNullable(s.string()),
  giftingNote: s.optionalNullable(s.string()),
  _keysMap: {
    bonusNote: "bonus_note",
    giftingNote: "gifting_note",
  },
};

export const finderDealTermsInternalSchema: Schema<FinderDealTerms> = s.object<FinderDealTerms>(
  finderDealTermsProperties,
  { additionalProperties: s.json() },
);

export const finderDealTermsSchema: Schema<FinderDealTerms> = s.lazySchema(() =>
  s.object<FinderDealTerms>(
    {
      ...finderDealTermsProperties,
      rate: finderDealRateSchema,
      tiers: s.optional(s.array(s.lazy(() => tierSchema)).check(s.maxLength(5))),
      bonusNote: s.optionalNullable(s.string().check(s.maxLength(500))),
      giftingNote: s.optionalNullable(s.string().check(s.maxLength(500))),
    },
    { additionalProperties: s.json() },
  ),
);
