import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAffiliaterailComRecruitAffiliatesAiApiSchema,
  type KindAffiliaterailComRecruitAffiliatesAiApi,
} from "./kind-affiliaterail-com-recruit-affiliates-ai-api.js";

export type EntryModel = {
  kind: KindAffiliaterailComRecruitAffiliatesAiApi;
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const entryModelProperties: s.Shape<EntryModel> = {
  kind: kindAffiliaterailComRecruitAffiliatesAiApiSchema,
  value: s.string(),
};

export const entryModelInternalSchema: Schema<EntryModel> = s.object<EntryModel>(entryModelProperties, {
  additionalProperties: s.json(),
});

export const entryModelSchema: Schema<EntryModel> = s.lazySchema(() =>
  s.object<EntryModel>(
    {
      ...entryModelProperties,
      value: s.string().check(s.minLength(1), s.maxLength(320)),
    },
    { additionalProperties: s.json() },
  ),
);
