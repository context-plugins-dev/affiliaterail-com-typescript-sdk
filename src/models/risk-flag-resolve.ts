import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  StatusAffiliaterailComRiskApi,
  statusAffiliaterailComRiskApiSchema,
} from "./status-affiliaterail-com-risk-api.js";

export type RiskFlagResolve = {
  /** `dismissed` closes it as a false alarm @default StatusAffiliaterailComRiskApi.Resolved */
  status?: StatusAffiliaterailComRiskApi;
  /** What you found; required, and written to the audit log */
  note: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const riskFlagResolveProperties: s.Shape<RiskFlagResolve> = {
  status: s.defaulted(statusAffiliaterailComRiskApiSchema, StatusAffiliaterailComRiskApi.Resolved),
  note: s.string(),
};

export const riskFlagResolveInternalSchema: Schema<RiskFlagResolve> = s.object<RiskFlagResolve>(
  riskFlagResolveProperties,
  { additionalProperties: s.json() },
);

export const riskFlagResolveSchema: Schema<RiskFlagResolve> = s.lazySchema(() =>
  s.object<RiskFlagResolve>(
    {
      ...riskFlagResolveProperties,
      note: s.string().check(s.minLength(1), s.maxLength(1000)),
    },
    { additionalProperties: s.json() },
  ),
);
