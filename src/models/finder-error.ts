import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorAffiliaterailComRecruitAffiliatesWebhooksApiInternalSchema,
  errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  type ErrorAffiliaterailComRecruitAffiliatesWebhooksApi,
} from "./error-affiliaterail-com-recruit-affiliates-webhooks-api.js";

export type FinderError = {
  error: ErrorAffiliaterailComRecruitAffiliatesWebhooksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderErrorProperties: s.Shape<FinderError> = {
  error: errorAffiliaterailComRecruitAffiliatesWebhooksApiInternalSchema,
};

export const finderErrorInternalSchema: Schema<FinderError> = s.object<FinderError>(finderErrorProperties, {
  additionalProperties: s.json(),
});

export const finderErrorSchema: Schema<FinderError> = s.lazySchema(() =>
  s.object<FinderError>(
    {
      ...finderErrorProperties,
      error: errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
    },
    { additionalProperties: s.json() },
  ),
);
