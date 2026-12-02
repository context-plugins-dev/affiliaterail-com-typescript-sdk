import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationInternalSchema, applicationSchema, type Application } from "./application.js";

export type ApplicationList = {
  data: Application[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const applicationListProperties: s.Shape<ApplicationList> = {
  data: s.array(s.lazy(() => applicationInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const applicationListInternalSchema: Schema<ApplicationList> = s.object<ApplicationList>(
  applicationListProperties,
  { additionalProperties: s.json() },
);

export const applicationListSchema: Schema<ApplicationList> = s.lazySchema(() =>
  s.object<ApplicationList>(
    {
      ...applicationListProperties,
      data: s.array(s.lazy(() => applicationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
