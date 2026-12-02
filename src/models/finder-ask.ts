import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderProspectInternalSchema,
  finderProspectSchema,
  type FinderProspect,
} from "./finder-prospect.js";
import { searchForTheGapSchema, type SearchForTheGap } from "./search-for-the-gap.js";
import { understoodSchema, type Understood } from "./understood.js";

export type FinderAsk = {
  /** @default "finder_ask" */
  object?: "finder_ask";
  /** The filters the question set. Only what the question said or plainly meant */
  understood: Understood;
  /** Parts of the question no filter can hold, in your words */
  notUnderstood: string[];
  /** How many of this brand's prospects match */
  matched: number;
  /** The first matches, best fit first */
  prospects: FinderProspect[];
  /**
   * Set when under 10 match and the question had a topic: pass it to `POST /searches` to look for
   * more. Asking never starts a search
   */
  searchForTheGap: SearchForTheGap | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderAskProperties: s.Shape<FinderAsk> = {
  object: s.defaulted(s.literal("finder_ask"), "finder_ask"),
  understood: understoodSchema,
  notUnderstood: s.array(s.string()),
  matched: s.int(),
  prospects: s.array(s.lazy(() => finderProspectInternalSchema)),
  searchForTheGap: s.nullable(s.lazy(() => searchForTheGapSchema)),
  _keysMap: {
    notUnderstood: "not_understood",
    searchForTheGap: "search_for_the_gap",
  },
};

export const finderAskInternalSchema: Schema<FinderAsk> = s.object<FinderAsk>(finderAskProperties, {
  additionalProperties: s.json(),
});

export const finderAskSchema: Schema<FinderAsk> = s.lazySchema(() =>
  s.object<FinderAsk>(
    {
      ...finderAskProperties,
      prospects: s.array(s.lazy(() => finderProspectSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
