import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  title: string;
  /**
   * Where the link points. File uploads happen in the dashboard; the API manages links and existing
   * files.
   */
  url: string;
  folder?: string | null;
  groupIds?: string[];
  tagIds?: string[];
  /** @default true */
  published?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceCreateProperties: s.Shape<ResourceCreate> = {
  programId: s.string(),
  title: s.string(),
  url: s.string(),
  folder: s.optionalNullable(s.string()),
  groupIds: s.optional(s.array(s.string())),
  tagIds: s.optional(s.array(s.string())),
  published: s.defaulted(s.boolean(), true),
  _keysMap: {
    programId: "program_id",
    groupIds: "group_ids",
    tagIds: "tag_ids",
  },
};

export const resourceCreateInternalSchema: Schema<ResourceCreate> = s.object<ResourceCreate>(
  resourceCreateProperties,
  { additionalProperties: s.json() },
);

export const resourceCreateSchema: Schema<ResourceCreate> = s.lazySchema(() =>
  s.object<ResourceCreate>(
    {
      ...resourceCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      title: s.string().check(s.minLength(1), s.maxLength(120)),
      url: s.string().check(s.url()),
      folder: s.optionalNullable(s.string().check(s.maxLength(60))),
      groupIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?grp_")))),
      tagIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?tag_")))),
    },
    { additionalProperties: s.json() },
  ),
);
