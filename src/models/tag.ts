import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /** Prefixed id (`tag_…`) */
  id: string;
  /** @default "tag" */
  object?: "tag";
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  color: string;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const tagProperties: s.Shape<Tag> = {
  id: s.string(),
  object: s.defaulted(s.literal("tag"), "tag"),
  programId: s.string(),
  name: s.string(),
  color: s.string(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const tagInternalSchema: Schema<Tag> = s.object<Tag>(tagProperties, {
  additionalProperties: s.json(),
});

export const tagSchema: Schema<Tag> = s.lazySchema(() =>
  s.object<Tag>(
    {
      ...tagProperties,
      id: s.string().check(s.pattern("^(sample_)?tag_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
    },
    { additionalProperties: s.json() },
  ),
);
