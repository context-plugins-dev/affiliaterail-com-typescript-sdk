import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customerInternalSchema, customerSchema, type Customer } from "./customer.js";

export type CustomerList = {
  data: Customer[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerListProperties: s.Shape<CustomerList> = {
  data: s.array(s.lazy(() => customerInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const customerListInternalSchema: Schema<CustomerList> = s.object<CustomerList>(
  customerListProperties,
  { additionalProperties: s.json() },
);

export const customerListSchema: Schema<CustomerList> = s.lazySchema(() =>
  s.object<CustomerList>(
    {
      ...customerListProperties,
      data: s.array(s.lazy(() => customerSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
