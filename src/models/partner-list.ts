import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerInternalSchema, partnerSchema, type Partner } from "./partner.js";

export type PartnerList = {
  data: Partner[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerListProperties: s.Shape<PartnerList> = {
  data: s.array(s.lazy(() => partnerInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const partnerListInternalSchema: Schema<PartnerList> = s.object<PartnerList>(partnerListProperties, {
  additionalProperties: s.json(),
});

export const partnerListSchema: Schema<PartnerList> = s.lazySchema(() =>
  s.object<PartnerList>(
    {
      ...partnerListProperties,
      data: s.array(s.lazy(() => partnerSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
