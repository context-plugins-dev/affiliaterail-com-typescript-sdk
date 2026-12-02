import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type Application = {
  /** Prefixed id (`app_…`) */
  id: string;
  /** @default "application" */
  object?: "application";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`grp_…`) */
  groupId: string | null;
  /** Prefixed id (`part_…`) */
  partnerId: string | null;
  email: string;
  answers?: Record<string, unknown>;
  source: string | null;
  status: Status;
  reviewedByUserId: string | null;
  /** ISO-8601, UTC */
  reviewedAt: Date | null;
  rejectionReason: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const applicationProperties: s.Shape<Application> = {
  id: s.string(),
  object: s.defaulted(s.literal("application"), "application"),
  programId: s.string(),
  groupId: s.nullable(s.string()),
  partnerId: s.nullable(s.string()),
  email: s.string(),
  answers: s.optional(s.record(s.string(), s.unknown())),
  source: s.nullable(s.string()),
  status: statusSchema,
  reviewedByUserId: s.nullable(s.string()),
  reviewedAt: s.nullable(s.dateTime()),
  rejectionReason: s.nullable(s.string()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    groupId: "group_id",
    partnerId: "partner_id",
    reviewedByUserId: "reviewed_by_user_id",
    reviewedAt: "reviewed_at",
    rejectionReason: "rejection_reason",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const applicationInternalSchema: Schema<Application> = s.object<Application>(applicationProperties, {
  additionalProperties: s.json(),
});

export const applicationSchema: Schema<Application> = s.lazySchema(() =>
  s.object<Application>(
    {
      ...applicationProperties,
      id: s.string().check(s.pattern("^(sample_)?app_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      groupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      partnerId: s.nullable(s.string().check(s.pattern("^(sample_)?part_"))),
    },
    { additionalProperties: s.json() },
  ),
);
