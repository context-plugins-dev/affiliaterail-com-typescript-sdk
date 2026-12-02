import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type TagList = {
  data: Tag[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagListProperties: s.Shape<TagList> = {
  data: s.array(s.lazy(() => tagInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const tagListInternalSchema: Schema<TagList> = s.object<TagList>(tagListProperties, {
  additionalProperties: s.json(),
});

export const tagListSchema: Schema<TagList> = s.lazySchema(() =>
  s.object<TagList>(
    {
      ...tagListProperties,
      data: s.array(s.lazy(() => tagSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
