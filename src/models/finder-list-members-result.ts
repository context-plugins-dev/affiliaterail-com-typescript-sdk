import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderListMembersResult = {
  /** @default "finder_list_members_result" */
  object?: "finder_list_members_result";
  /** Prefixed id (`fls_…`) */
  listId: string;
  changed: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderListMembersResultProperties: s.Shape<FinderListMembersResult> = {
  object: s.defaulted(s.literal("finder_list_members_result"), "finder_list_members_result"),
  listId: s.string(),
  changed: s.int(),
  _keysMap: {
    listId: "list_id",
  },
};

export const finderListMembersResultInternalSchema: Schema<FinderListMembersResult> =
  s.object<FinderListMembersResult>(finderListMembersResultProperties, { additionalProperties: s.json() });

export const finderListMembersResultSchema: Schema<FinderListMembersResult> = s.lazySchema(() =>
  s.object<FinderListMembersResult>(
    {
      ...finderListMembersResultProperties,
      listId: s.string().check(s.pattern("^(sample_)?fls_")),
    },
    { additionalProperties: s.json() },
  ),
);
