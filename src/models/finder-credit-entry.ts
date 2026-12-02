import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kind1AffiliaterailComRecruitAffiliatesAiApiSchema,
  type Kind1AffiliaterailComRecruitAffiliatesAiApi,
} from "./kind1-affiliaterail-com-recruit-affiliates-ai-api.js";

export type FinderCreditEntry = {
  /** Prefixed id (`fce_…`) */
  id: string;
  /** @default "finder_credit_entry" */
  object?: "finder_credit_entry";
  kind: Kind1AffiliaterailComRecruitAffiliatesAiApi;
  /** Negative for a spend, positive for a refund or a bonus */
  amount: number;
  reason: string;
  /** The prospect a reveal was for, or the search */
  relatedId: string | null;
  /** On a refund, the entry it gives back */
  refundOf: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCreditEntryProperties: s.Shape<FinderCreditEntry> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_credit_entry"), "finder_credit_entry"),
  kind: kind1AffiliaterailComRecruitAffiliatesAiApiSchema,
  amount: s.int(),
  reason: s.string(),
  relatedId: s.nullable(s.string()),
  refundOf: s.nullable(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    relatedId: "related_id",
    refundOf: "refund_of",
    createdAt: "created_at",
  },
};

export const finderCreditEntryInternalSchema: Schema<FinderCreditEntry> = s.object<FinderCreditEntry>(
  finderCreditEntryProperties,
  { additionalProperties: s.json() },
);

export const finderCreditEntrySchema: Schema<FinderCreditEntry> = s.lazySchema(() =>
  s.object<FinderCreditEntry>(
    {
      ...finderCreditEntryProperties,
      id: s.string().check(s.pattern("^(sample_)?fce_")),
    },
    { additionalProperties: s.json() },
  ),
);
