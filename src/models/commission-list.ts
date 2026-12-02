import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commissionInternalSchema, commissionSchema, type Commission } from "./commission.js";

export type CommissionList = {
  data: Commission[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commissionListProperties: s.Shape<CommissionList> = {
  data: s.array(s.lazy(() => commissionInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const commissionListInternalSchema: Schema<CommissionList> = s.object<CommissionList>(
  commissionListProperties,
  { additionalProperties: s.json() },
);

export const commissionListSchema: Schema<CommissionList> = s.lazySchema(() =>
  s.object<CommissionList>(
    {
      ...commissionListProperties,
      data: s.array(s.lazy(() => commissionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
