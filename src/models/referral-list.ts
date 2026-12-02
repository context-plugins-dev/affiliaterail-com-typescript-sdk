import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referralInternalSchema, referralSchema, type Referral } from "./referral.js";

export type ReferralList = {
  data: Referral[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referralListProperties: s.Shape<ReferralList> = {
  data: s.array(s.lazy(() => referralInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const referralListInternalSchema: Schema<ReferralList> = s.object<ReferralList>(
  referralListProperties,
  { additionalProperties: s.json() },
);

export const referralListSchema: Schema<ReferralList> = s.lazySchema(() =>
  s.object<ReferralList>(
    {
      ...referralListProperties,
      data: s.array(s.lazy(() => referralSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
