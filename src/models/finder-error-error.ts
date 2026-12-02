import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorAffiliaterailComRecruitAffiliatesWebhooksApiInternalSchema,
  errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  type ErrorAffiliaterailComRecruitAffiliatesWebhooksApi,
} from "./error-affiliaterail-com-recruit-affiliates-webhooks-api.js";

export type FinderErrorError = {
  error: ErrorAffiliaterailComRecruitAffiliatesWebhooksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderErrorErrorProperties: s.Shape<FinderErrorError> = {
  error: errorAffiliaterailComRecruitAffiliatesWebhooksApiInternalSchema,
};

export const finderErrorErrorInternalSchema: Schema<FinderErrorError> = s.object<FinderErrorError>(
  finderErrorErrorProperties,
  { additionalProperties: s.json() },
);

export const finderErrorErrorSchema: Schema<FinderErrorError> = s.lazySchema(() =>
  s.object<FinderErrorError>(
    {
      ...finderErrorErrorProperties,
      error: errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
