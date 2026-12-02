import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kind7Schema, type Kind7 } from "./kind7.js";

export type Actor = {
  kind: Kind7;
  /** The teammate's id from `GET /team`, or null for the system */
  memberId: string | null;
  name: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorSchema: Schema<Actor> = s.object<Actor>(
  {
    kind: kind7Schema,
    memberId: s.nullable(s.string()),
    name: s.nullable(s.string()),
    _keysMap: {
      memberId: "member_id",
    },
  },
  { additionalProperties: s.json() },
);
