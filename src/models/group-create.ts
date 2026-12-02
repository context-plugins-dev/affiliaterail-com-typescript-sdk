import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  description?: string;
  landingUrl?: string;
  isPrivate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const groupCreateProperties: s.Shape<GroupCreate> = {
  programId: s.string(),
  name: s.string(),
  description: s.optional(s.string()),
  landingUrl: s.optional(s.string()),
  isPrivate: s.optional(s.boolean()),
  _keysMap: {
    programId: "program_id",
    landingUrl: "landing_url",
    isPrivate: "is_private",
  },
};

export const groupCreateInternalSchema: Schema<GroupCreate> = s.object<GroupCreate>(groupCreateProperties, {
  additionalProperties: s.json(),
});

export const groupCreateSchema: Schema<GroupCreate> = s.lazySchema(() =>
  s.object<GroupCreate>(
    {
      ...groupCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      name: s.string().check(s.minLength(1)),
      landingUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
