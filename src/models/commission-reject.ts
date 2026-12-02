import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommissionReject = {
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commissionRejectProperties: s.Shape<CommissionReject> = {
  reason: s.string(),
};

export const commissionRejectInternalSchema: Schema<CommissionReject> = s.object<CommissionReject>(
  commissionRejectProperties,
  { additionalProperties: s.json() },
);

export const commissionRejectSchema: Schema<CommissionReject> = s.lazySchema(() =>
  s.object<CommissionReject>(
    {
      ...commissionRejectProperties,
      reason: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
