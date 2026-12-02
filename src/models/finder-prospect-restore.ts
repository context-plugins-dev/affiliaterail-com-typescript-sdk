import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderProspectRestore = {
  /** 1 to 100 prospect ids */
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderProspectRestoreProperties: s.Shape<FinderProspectRestore> = {
  ids: s.array(s.string()),
};

export const finderProspectRestoreInternalSchema: Schema<FinderProspectRestore> =
  s.object<FinderProspectRestore>(finderProspectRestoreProperties, { additionalProperties: s.json() });

export const finderProspectRestoreSchema: Schema<FinderProspectRestore> = s.lazySchema(() =>
  s.object<FinderProspectRestore>(
    {
      ...finderProspectRestoreProperties,
      ids: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
