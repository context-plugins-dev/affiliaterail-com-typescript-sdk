import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderCreditBalanceSchema, type FinderCreditBalance } from "./finder-credit-balance.js";

export type FinderCredits = {
  /** @default "finder_credits" */
  object?: "finder_credits";
  balances: FinderCreditBalance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderCreditsSchema: Schema<FinderCredits> = s.object<FinderCredits>(
  {
    object: s.defaulted(s.literal("finder_credits"), "finder_credits"),
    balances: s.array(s.lazy(() => finderCreditBalanceSchema)),
  },
  { additionalProperties: s.json() },
);
