import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PayoutBatchCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Last instant of the earning period */
  periodEnd: Date;
  /** ISO-8601, UTC */
  periodStart?: Date;
  partnerIds?: string[];
  /** Prefixed id (`grp_…`) */
  groupId?: string;
  /** @default false */
  ignoreThreshold?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const payoutBatchCreateProperties: s.Shape<PayoutBatchCreate> = {
  programId: s.string(),
  periodEnd: s.dateTime(),
  periodStart: s.optional(s.dateTime()),
  partnerIds: s.optional(s.array(s.string())),
  groupId: s.optional(s.string()),
  ignoreThreshold: s.defaulted(s.boolean(), false),
  _keysMap: {
    programId: "program_id",
    periodEnd: "period_end",
    periodStart: "period_start",
    partnerIds: "partner_ids",
    groupId: "group_id",
    ignoreThreshold: "ignore_threshold",
  },
};

export const payoutBatchCreateInternalSchema: Schema<PayoutBatchCreate> = s.object<PayoutBatchCreate>(
  payoutBatchCreateProperties,
  { additionalProperties: s.json() },
);

export const payoutBatchCreateSchema: Schema<PayoutBatchCreate> = s.lazySchema(() =>
  s.object<PayoutBatchCreate>(
    {
      ...payoutBatchCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?part_")))),
      groupId: s.optional(s.string().check(s.pattern("^(sample_)?grp_"))),
    },
    { additionalProperties: s.json() },
  ),
);
