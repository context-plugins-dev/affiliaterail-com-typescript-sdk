import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kind1AffiliaterailComRecruitAffiliatesAiApiSchema,
  type Kind1AffiliaterailComRecruitAffiliatesAiApi,
} from "./kind1-affiliaterail-com-recruit-affiliates-ai-api.js";

export type FinderCreditBalance = {
  kind: Kind1AffiliaterailComRecruitAffiliatesAiApi;
  /** This period's allowance. Null means no limit. */
  allowance: number | null;
  /** Spent this period, net of refunds */
  spent: number;
  /** Left, bonus credits included. Null means no limit. */
  remaining: number | null;
  /** ISO-8601, UTC */
  resetsAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderCreditBalanceSchema: Schema<FinderCreditBalance> = s.object<FinderCreditBalance>(
  {
    kind: kind1AffiliaterailComRecruitAffiliatesAiApiSchema,
    allowance: s.nullable(s.int()),
    spent: s.int(),
    remaining: s.nullable(s.int()),
    resetsAt: s.dateTime(),
    _keysMap: {
      resetsAt: "resets_at",
    },
  },
  { additionalProperties: s.json() },
);
