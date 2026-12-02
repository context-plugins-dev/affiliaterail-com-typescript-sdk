import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerAffiliaterailComRiskApiInternalSchema,
  customerAffiliaterailComRiskApiSchema,
  type CustomerAffiliaterailComRiskApi,
} from "./customer-affiliaterail-com-risk-api.js";
import {
  partnerAffiliaterailComRiskApiInternalSchema,
  partnerAffiliaterailComRiskApiSchema,
  type PartnerAffiliaterailComRiskApi,
} from "./partner-affiliaterail-com-risk-api.js";
import { severitySchema, type Severity } from "./severity.js";
import {
  status1AffiliaterailComRiskApiSchema,
  type Status1AffiliaterailComRiskApi,
} from "./status1-affiliaterail-com-risk-api.js";

export type RiskFlag = {
  /** Prefixed id (`rsk_…`) */
  id: string;
  /** @default "risk_flag" */
  object?: "risk_flag";
  kind: string;
  severity: Severity;
  status: Status1AffiliaterailComRiskApi;
  /** What the check saw: rates, ids, windows */
  evidence: Record<string, unknown>;
  partner: PartnerAffiliaterailComRiskApi | null;
  customer: CustomerAffiliaterailComRiskApi | null;
  /** ISO-8601, UTC */
  resolvedAt: Date | null;
  resolvedBy: string | null;
  resolutionNote: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const riskFlagProperties: s.Shape<RiskFlag> = {
  id: s.string(),
  object: s.defaulted(s.literal("risk_flag"), "risk_flag"),
  kind: s.string(),
  severity: severitySchema,
  status: status1AffiliaterailComRiskApiSchema,
  evidence: s.record(s.string(), s.unknown()),
  partner: s.nullable(s.lazy(() => partnerAffiliaterailComRiskApiInternalSchema)),
  customer: s.nullable(s.lazy(() => customerAffiliaterailComRiskApiInternalSchema)),
  resolvedAt: s.nullable(s.dateTime()),
  resolvedBy: s.nullable(s.string()),
  resolutionNote: s.nullable(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    resolvedAt: "resolved_at",
    resolvedBy: "resolved_by",
    resolutionNote: "resolution_note",
    createdAt: "created_at",
  },
};

export const riskFlagInternalSchema: Schema<RiskFlag> = s.object<RiskFlag>(riskFlagProperties, {
  additionalProperties: s.json(),
});

export const riskFlagSchema: Schema<RiskFlag> = s.lazySchema(() =>
  s.object<RiskFlag>(
    {
      ...riskFlagProperties,
      id: s.string().check(s.pattern("^(sample_)?rsk_")),
      partner: s.nullable(s.lazy(() => partnerAffiliaterailComRiskApiSchema)),
      customer: s.nullable(s.lazy(() => customerAffiliaterailComRiskApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
