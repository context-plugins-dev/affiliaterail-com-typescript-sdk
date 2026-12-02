import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceUpdate = {
  title?: string;
  /** Links only; a file's URL is its blob */
  url?: string;
  folder?: string | null;
  groupIds?: string[];
  tagIds?: string[];
  published?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceUpdateProperties: s.Shape<ResourceUpdate> = {
  title: s.optional(s.string()),
  url: s.optional(s.string()),
  folder: s.optionalNullable(s.string()),
  groupIds: s.optional(s.array(s.string())),
  tagIds: s.optional(s.array(s.string())),
  published: s.optional(s.boolean()),
  _keysMap: {
    groupIds: "group_ids",
    tagIds: "tag_ids",
  },
};

export const resourceUpdateInternalSchema: Schema<ResourceUpdate> = s.object<ResourceUpdate>(
  resourceUpdateProperties,
  { additionalProperties: s.json() },
);

export const resourceUpdateSchema: Schema<ResourceUpdate> = s.lazySchema(() =>
  s.object<ResourceUpdate>(
    {
      ...resourceUpdateProperties,
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(120))),
      url: s.optional(s.string().check(s.url())),
      folder: s.optionalNullable(s.string().check(s.maxLength(60))),
      groupIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?grp_")))),
      tagIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?tag_")))),
    },
    { additionalProperties: s.json() },
  ),
);
