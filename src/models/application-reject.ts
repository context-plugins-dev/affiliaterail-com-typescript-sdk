import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationReject = {
  /** Shown to the applicant word for word. Blank falls back to the program's default sentence. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const applicationRejectProperties: s.Shape<ApplicationReject> = {
  reason: s.optional(s.string()),
};

export const applicationRejectInternalSchema: Schema<ApplicationReject> = s.object<ApplicationReject>(
  applicationRejectProperties,
  { additionalProperties: s.json() },
);

export const applicationRejectSchema: Schema<ApplicationReject> = s.lazySchema(() =>
  s.object<ApplicationReject>(
    {
      ...applicationRejectProperties,
      reason: s.optional(s.string().check(s.maxLength(1000))),
    },
    { additionalProperties: s.json() },
  ),
);
