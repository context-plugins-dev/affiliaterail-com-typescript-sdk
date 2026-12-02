import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkInternalSchema, linkSchema, type Link } from "./link.js";

export type LinkList = {
  data: Link[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkListProperties: s.Shape<LinkList> = {
  data: s.array(s.lazy(() => linkInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const linkListInternalSchema: Schema<LinkList> = s.object<LinkList>(linkListProperties, {
  additionalProperties: s.json(),
});

export const linkListSchema: Schema<LinkList> = s.lazySchema(() =>
  s.object<LinkList>(
    {
      ...linkListProperties,
      data: s.array(s.lazy(() => linkSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
