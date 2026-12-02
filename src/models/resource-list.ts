import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceInternalSchema, resourceSchema, type Resource } from "./resource.js";

export type ResourceList = {
  data: Resource[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceListProperties: s.Shape<ResourceList> = {
  data: s.array(s.lazy(() => resourceInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const resourceListInternalSchema: Schema<ResourceList> = s.object<ResourceList>(
  resourceListProperties,
  { additionalProperties: s.json() },
);

export const resourceListSchema: Schema<ResourceList> = s.lazySchema(() =>
  s.object<ResourceList>(
    {
      ...resourceListProperties,
      data: s.array(s.lazy(() => resourceSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
