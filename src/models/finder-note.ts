import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorSchema, type Author } from "./author.js";

export type FinderNote = {
  /** Prefixed id (`fcn_…`) */
  id: string;
  /** @default "finder_note" */
  object?: "finder_note";
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  /** Plain text. A mention of a teammate reads as \@Name. */
  body: string;
  author: Author;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  edited: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderNoteProperties: s.Shape<FinderNote> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_note"), "finder_note"),
  prospectId: s.string(),
  body: s.string(),
  author: authorSchema,
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  edited: s.boolean(),
  _keysMap: {
    prospectId: "prospect_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const finderNoteInternalSchema: Schema<FinderNote> = s.object<FinderNote>(finderNoteProperties, {
  additionalProperties: s.json(),
});

export const finderNoteSchema: Schema<FinderNote> = s.lazySchema(() =>
  s.object<FinderNote>(
    {
      ...finderNoteProperties,
      id: s.string().check(s.pattern("^(sample_)?fcn_")),
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
    },
    { additionalProperties: s.json() },
  ),
);
