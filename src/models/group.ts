import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statsAffiliaterailComGroupsApiSchema,
  type StatsAffiliaterailComGroupsApi,
} from "./stats-affiliaterail-com-groups-api.js";

export type Group = {
  /** Prefixed id (`grp_…`) */
  id: string;
  /** @default "group" */
  object?: "group";
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  slug: string;
  description: string | null;
  landingUrl: string | null;
  isPrivate: boolean;
  isDefault: boolean;
  stats?: StatsAffiliaterailComGroupsApi;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupProperties: s.Shape<Group> = {
  id: s.string(),
  object: s.defaulted(s.literal("group"), "group"),
  programId: s.string(),
  name: s.string(),
  slug: s.string(),
  description: s.nullable(s.string()),
  landingUrl: s.nullable(s.string()),
  isPrivate: s.boolean(),
  isDefault: s.boolean(),
  stats: s.optional(s.lazy(() => statsAffiliaterailComGroupsApiSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    landingUrl: "landing_url",
    isPrivate: "is_private",
    isDefault: "is_default",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const groupInternalSchema: Schema<Group> = s.object<Group>(groupProperties, {
  additionalProperties: s.json(),
});

export const groupSchema: Schema<Group> = s.lazySchema(() =>
  s.object<Group>(
    {
      ...groupProperties,
      id: s.string().check(s.pattern("^(sample_)?grp_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
    },
    { additionalProperties: s.json() },
  ),
);
