import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderProspectSave = {
  /** 1 to 100 prospect ids */
  ids: string[];
  /** Also put them on this list */
  listId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderProspectSaveProperties: s.Shape<FinderProspectSave> = {
  ids: s.array(s.string()),
  listId: s.optional(s.string()),
  _keysMap: {
    listId: "list_id",
  },
};

export const finderProspectSaveInternalSchema: Schema<FinderProspectSave> = s.object<FinderProspectSave>(
  finderProspectSaveProperties,
  { additionalProperties: s.json() },
);

export const finderProspectSaveSchema: Schema<FinderProspectSave> = s.lazySchema(() =>
  s.object<FinderProspectSave>(
    {
      ...finderProspectSaveProperties,
      ids: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.minLength(1), s.maxLength(100)),
      listId: s.optional(s.string().check(s.pattern("^(sample_)?fls_"))),
    },
    { additionalProperties: s.json() },
  ),
);
