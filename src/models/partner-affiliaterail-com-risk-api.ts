import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartnerAffiliaterailComRiskApi = {
  /** Prefixed id (`part_…`) */
  id: string;
  name: string;
  handle: string;
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerAffiliaterailComRiskApiProperties: s.Shape<PartnerAffiliaterailComRiskApi> = {
  id: s.string(),
  name: s.string(),
  handle: s.string(),
  status: s.string(),
};

export const partnerAffiliaterailComRiskApiInternalSchema: Schema<PartnerAffiliaterailComRiskApi> =
  s.object<PartnerAffiliaterailComRiskApi>(partnerAffiliaterailComRiskApiProperties, {
    additionalProperties: s.json(),
  });

export const partnerAffiliaterailComRiskApiSchema: Schema<PartnerAffiliaterailComRiskApi> = s.lazySchema(() =>
  s.object<PartnerAffiliaterailComRiskApi>(
    {
      ...partnerAffiliaterailComRiskApiProperties,
      id: s.string().check(s.pattern("^(sample_)?part_")),
    },
    { additionalProperties: s.json() },
  ),
);
