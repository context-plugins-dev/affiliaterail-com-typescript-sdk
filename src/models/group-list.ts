import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupInternalSchema, groupSchema, type Group } from "./group.js";

export type GroupList = {
  data: Group[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupListProperties: s.Shape<GroupList> = {
  data: s.array(s.lazy(() => groupInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const groupListInternalSchema: Schema<GroupList> = s.object<GroupList>(groupListProperties, {
  additionalProperties: s.json(),
});

export const groupListSchema: Schema<GroupList> = s.lazySchema(() =>
  s.object<GroupList>(
    {
      ...groupListProperties,
      data: s.array(s.lazy(() => groupSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
