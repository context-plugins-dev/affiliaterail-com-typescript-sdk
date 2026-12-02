import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clickInternalSchema, clickSchema, type Click } from "./click.js";

export type ClickList = {
  data: Click[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clickListProperties: s.Shape<ClickList> = {
  data: s.array(s.lazy(() => clickInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const clickListInternalSchema: Schema<ClickList> = s.object<ClickList>(clickListProperties, {
  additionalProperties: s.json(),
});

export const clickListSchema: Schema<ClickList> = s.lazySchema(() =>
  s.object<ClickList>(
    {
      ...clickListProperties,
      data: s.array(s.lazy(() => clickSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
