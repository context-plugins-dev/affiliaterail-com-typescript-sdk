import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statsAffiliaterailComMessagingApiSchema,
  type StatsAffiliaterailComMessagingApi,
} from "./stats-affiliaterail-com-messaging-api.js";
import {
  statusAffiliaterailComMessagingApiSchema,
  type StatusAffiliaterailComMessagingApi,
} from "./status-affiliaterail-com-messaging-api.js";

export type Campaign = {
  /** Prefixed id (`camp_…`) */
  id: string;
  /** @default "campaign" */
  object?: "campaign";
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  subject: string;
  status: StatusAffiliaterailComMessagingApi;
  /** ISO-8601, UTC */
  scheduledAt: Date | null;
  /** ISO-8601, UTC */
  sentAt: Date | null;
  stats: StatsAffiliaterailComMessagingApi;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const campaignProperties: s.Shape<Campaign> = {
  id: s.string(),
  object: s.defaulted(s.literal("campaign"), "campaign"),
  programId: s.string(),
  name: s.string(),
  subject: s.string(),
  status: statusAffiliaterailComMessagingApiSchema,
  scheduledAt: s.nullable(s.dateTime()),
  sentAt: s.nullable(s.dateTime()),
  stats: statsAffiliaterailComMessagingApiSchema,
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    scheduledAt: "scheduled_at",
    sentAt: "sent_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const campaignInternalSchema: Schema<Campaign> = s.object<Campaign>(campaignProperties, {
  additionalProperties: s.json(),
});

export const campaignSchema: Schema<Campaign> = s.lazySchema(() =>
  s.object<Campaign>(
    {
      ...campaignProperties,
      id: s.string().check(s.pattern("^(sample_)?camp_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
    },
    { additionalProperties: s.json() },
  ),
);
