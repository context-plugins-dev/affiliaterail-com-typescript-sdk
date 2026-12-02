import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Author = {
  /** The author's team member id (`GET /team`), or null when they've left the team */
  memberId: string | null;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorSchema: Schema<Author> = s.object<Author>(
  {
    memberId: s.nullable(s.string()),
    name: s.string(),
    _keysMap: {
      memberId: "member_id",
    },
  },
  { additionalProperties: s.json() },
);
