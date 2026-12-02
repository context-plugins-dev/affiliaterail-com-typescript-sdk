import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  color?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagCreateProperties: s.Shape<TagCreate> = {
  programId: s.string(),
  name: s.string(),
  color: s.optional(s.string()),
  _keysMap: {
    programId: "program_id",
  },
};

export const tagCreateInternalSchema: Schema<TagCreate> = s.object<TagCreate>(tagCreateProperties, {
  additionalProperties: s.json(),
});

export const tagCreateSchema: Schema<TagCreate> = s.lazySchema(() =>
  s.object<TagCreate>(
    {
      ...tagCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      name: s.string().check(s.minLength(1)),
      color: s.optional(s.string().check(s.pattern("^#[0-9A-Fa-f]{6}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
