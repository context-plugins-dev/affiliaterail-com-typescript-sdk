import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taxFormStatusInternalSchema, taxFormStatusSchema, type TaxFormStatus } from "./tax-form-status.js";

export type TaxFormStatusList = {
  data: TaxFormStatus[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taxFormStatusListProperties: s.Shape<TaxFormStatusList> = {
  data: s.array(s.lazy(() => taxFormStatusInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const taxFormStatusListInternalSchema: Schema<TaxFormStatusList> = s.object<TaxFormStatusList>(
  taxFormStatusListProperties,
  { additionalProperties: s.json() },
);

export const taxFormStatusListSchema: Schema<TaxFormStatusList> = s.lazySchema(() =>
  s.object<TaxFormStatusList>(
    {
      ...taxFormStatusListProperties,
      data: s.array(s.lazy(() => taxFormStatusSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
