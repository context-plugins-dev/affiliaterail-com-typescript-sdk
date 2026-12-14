import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindActorSchema, type KindActor } from "./kind-actor.js";

export type Actor = {
  kind: KindActor;
  /** The teammate's id from `GET /team`, or null for the system */
  memberId: string | null;
  name: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actorSchema: Schema<Actor> = s.object<Actor>(
  {
    kind: kindActorSchema,
    memberId: s.nullable(s.string()),
    name: s.nullable(s.string()),
    _keysMap: {
      memberId: "member_id",
    },
  },
  { additionalProperties: s.json() },
);
