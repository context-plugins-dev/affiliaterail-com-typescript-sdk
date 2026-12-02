import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type FinderProspectHide = {
  /** 1 to 100 prospect ids */
  ids: string[];
  /**
   * Why they're not a fit. Some reasons also tune the brand's settings; `effects` in the answer
   * says which.
   */
  reason: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderProspectHideProperties: s.Shape<FinderProspectHide> = {
  ids: s.array(s.string()),
  reason: reasonSchema,
};

export const finderProspectHideInternalSchema: Schema<FinderProspectHide> = s.object<FinderProspectHide>(
  finderProspectHideProperties,
  { additionalProperties: s.json() },
);

export const finderProspectHideSchema: Schema<FinderProspectHide> = s.lazySchema(() =>
  s.object<FinderProspectHide>(
    {
      ...finderProspectHideProperties,
      ids: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
