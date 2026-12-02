import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type FinderTeamMember = {
  /** The team member id, as webhook events name it (`tm_...`) */
  id: string;
  /** @default "finder_team_member" */
  object?: "finder_team_member";
  /** What `assignee_user_id` and `author_user_id` take */
  userId: string;
  name: string;
  role: Role;
  /** Shown only when the key was made by an owner or an admin */
  email: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderTeamMemberSchema: Schema<FinderTeamMember> = s.object<FinderTeamMember>(
  {
    id: s.string(),
    object: s.defaulted(s.literal("finder_team_member"), "finder_team_member"),
    userId: s.string(),
    name: s.string(),
    role: roleSchema,
    email: s.nullable(s.string()),
    _keysMap: {
      userId: "user_id",
    },
  },
  { additionalProperties: s.json() },
);
