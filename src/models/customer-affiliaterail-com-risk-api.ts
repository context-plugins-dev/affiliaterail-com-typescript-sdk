import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerAffiliaterailComRiskApi = {
  /** Prefixed id (`cus_…`) */
  id: string;
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerAffiliaterailComRiskApiProperties: s.Shape<CustomerAffiliaterailComRiskApi> = {
  id: s.string(),
  label: s.string(),
};

export const customerAffiliaterailComRiskApiInternalSchema: Schema<CustomerAffiliaterailComRiskApi> =
  s.object<CustomerAffiliaterailComRiskApi>(customerAffiliaterailComRiskApiProperties, {
    additionalProperties: s.json(),
  });

export const customerAffiliaterailComRiskApiSchema: Schema<CustomerAffiliaterailComRiskApi> = s.lazySchema(
  () =>
    s.object<CustomerAffiliaterailComRiskApi>(
      {
        ...customerAffiliaterailComRiskApiProperties,
        id: s.string().check(s.pattern("^(sample_)?cus_")),
      },
      { additionalProperties: s.json() },
    ),
);
