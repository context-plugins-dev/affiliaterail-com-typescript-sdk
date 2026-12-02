import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { programInternalSchema, programSchema, type Program } from "./program.js";

export type ProgramList = {
  data: Program[];
  /** Pass the last object's id as `starting_after` to fetch the next page */
  hasMore: boolean;
  /** Count of every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const programListProperties: s.Shape<ProgramList> = {
  data: s.array(s.lazy(() => programInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const programListInternalSchema: Schema<ProgramList> = s.object<ProgramList>(programListProperties, {
  additionalProperties: s.json(),
});

export const programListSchema: Schema<ProgramList> = s.lazySchema(() =>
  s.object<ProgramList>(
    {
      ...programListProperties,
      data: s.array(s.lazy(() => programSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
