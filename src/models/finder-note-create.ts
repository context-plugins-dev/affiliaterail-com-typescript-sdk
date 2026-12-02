import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderNoteCreate = {
  /** Plain text, up to 5,000 characters. */
  body: string;
  /**
   * A teammate's `user_id` from `GET /team`. Leave it out and the note is from whoever made the
   * key, or the account owner if they've left.
   */
  authorUserId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderNoteCreateProperties: s.Shape<FinderNoteCreate> = {
  body: s.string(),
  authorUserId: s.optional(s.string()),
  _keysMap: {
    authorUserId: "author_user_id",
  },
};

export const finderNoteCreateInternalSchema: Schema<FinderNoteCreate> = s.object<FinderNoteCreate>(
  finderNoteCreateProperties,
  { additionalProperties: s.json() },
);

export const finderNoteCreateSchema: Schema<FinderNoteCreate> = s.lazySchema(() =>
  s.object<FinderNoteCreate>(
    {
      ...finderNoteCreateProperties,
      body: s.string().check(s.minLength(1), s.maxLength(5000)),
    },
    { additionalProperties: s.json() },
  ),
);
