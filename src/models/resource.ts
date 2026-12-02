import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAffiliaterailComResourcesApiSchema,
  type KindAffiliaterailComResourcesApi,
} from "./kind-affiliaterail-com-resources-api.js";

export type Resource = {
  /** Prefixed id (`res_…`) */
  id: string;
  /** @default "resource" */
  object?: "resource";
  /** Prefixed id (`prg_…`) */
  programId: string;
  kind: KindAffiliaterailComResourcesApi;
  title: string;
  url: string;
  folder: string | null;
  mimeType: string | null;
  sizeBytes: number | null;
  /** Empty means every group sees it */
  groupIds: string[];
  tagIds: string[];
  position: number;
  published: boolean;
  /** ISO-8601, UTC */
  publishedAt: Date | null;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resourceProperties: s.Shape<Resource> = {
  id: s.string(),
  object: s.defaulted(s.literal("resource"), "resource"),
  programId: s.string(),
  kind: kindAffiliaterailComResourcesApiSchema,
  title: s.string(),
  url: s.string(),
  folder: s.nullable(s.string()),
  mimeType: s.nullable(s.string()),
  sizeBytes: s.nullable(s.int()),
  groupIds: s.array(s.string()),
  tagIds: s.array(s.string()),
  position: s.int(),
  published: s.boolean(),
  publishedAt: s.nullable(s.dateTime()),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    mimeType: "mime_type",
    sizeBytes: "size_bytes",
    groupIds: "group_ids",
    tagIds: "tag_ids",
    publishedAt: "published_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const resourceInternalSchema: Schema<Resource> = s.object<Resource>(resourceProperties, {
  additionalProperties: s.json(),
});

export const resourceSchema: Schema<Resource> = s.lazySchema(() =>
  s.object<Resource>(
    {
      ...resourceProperties,
      id: s.string().check(s.pattern("^(sample_)?res_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      groupIds: s.array(s.string().check(s.pattern("^(sample_)?grp_"))),
      tagIds: s.array(s.string().check(s.pattern("^(sample_)?tag_"))),
    },
    { additionalProperties: s.json() },
  ),
);
