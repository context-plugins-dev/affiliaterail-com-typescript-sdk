import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sequenceInternalSchema, sequenceSchema, type Sequence } from "./sequence.js";

export type SequenceList = {
  data: Sequence[];
  hasMore: boolean;
  totalCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sequenceListProperties: s.Shape<SequenceList> = {
  data: s.array(s.lazy(() => sequenceInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
  },
};

export const sequenceListInternalSchema: Schema<SequenceList> = s.object<SequenceList>(
  sequenceListProperties,
  { additionalProperties: s.json() },
);

export const sequenceListSchema: Schema<SequenceList> = s.lazySchema(() =>
  s.object<SequenceList>(
    {
      ...sequenceListProperties,
      data: s.array(s.lazy(() => sequenceSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
