import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commissionInternalSchema, commissionSchema, type Commission } from "./commission.js";

export type MaturingCommissionList = {
  data: Commission[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const maturingCommissionListProperties: s.Shape<MaturingCommissionList> = {
  data: s.array(s.lazy(() => commissionInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const maturingCommissionListInternalSchema: Schema<MaturingCommissionList> =
  s.object<MaturingCommissionList>(maturingCommissionListProperties, { additionalProperties: s.json() });

export const maturingCommissionListSchema: Schema<MaturingCommissionList> = s.lazySchema(() =>
  s.object<MaturingCommissionList>(
    {
      ...maturingCommissionListProperties,
      data: s.array(s.lazy(() => commissionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
