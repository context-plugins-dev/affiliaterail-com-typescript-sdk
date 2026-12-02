import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ErrorAffiliaterailComRecruitAffiliatesWebhooksApi = {
  type: Type;
  code: string;
  message: string;
  param?: string;
  /** The paragraph in the Recruit Affiliates API docs that explains this code */
  docsUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorAffiliaterailComRecruitAffiliatesWebhooksApiProperties: s.Shape<ErrorAffiliaterailComRecruitAffiliatesWebhooksApi> =
  {
    type: typeSchema,
    code: s.string(),
    message: s.string(),
    param: s.optional(s.string()),
    docsUrl: s.string(),
    _keysMap: {
      docsUrl: "docs_url",
    },
  };

export const errorAffiliaterailComRecruitAffiliatesWebhooksApiInternalSchema: Schema<ErrorAffiliaterailComRecruitAffiliatesWebhooksApi> =
  s.object<ErrorAffiliaterailComRecruitAffiliatesWebhooksApi>(
    errorAffiliaterailComRecruitAffiliatesWebhooksApiProperties,
    { additionalProperties: s.json() },
  );

export const errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema: Schema<ErrorAffiliaterailComRecruitAffiliatesWebhooksApi> =
  s.lazySchema(() =>
    s.object<ErrorAffiliaterailComRecruitAffiliatesWebhooksApi>(
      {
        ...errorAffiliaterailComRecruitAffiliatesWebhooksApiProperties,
        docsUrl: s.string().check(s.url()),
      },
      { additionalProperties: s.json() },
    ),
  );
