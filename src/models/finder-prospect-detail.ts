import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";
import { dealInternalSchema, dealSchema, type Deal } from "./deal.js";
import { doNotContactSchema, type DoNotContact } from "./do-not-contact.js";
import { finderEvidenceSchema, type FinderEvidence } from "./finder-evidence.js";
import { finderMetricSchema, type FinderMetric } from "./finder-metric.js";
import { fitSchema, type Fit } from "./fit.js";
import { hideReasonSchema, type HideReason } from "./hide-reason.js";
import { listInternalSchema, listSchema, type List } from "./list.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderProspectDetail = {
  /** Prefixed id (`fdi_…`) */
  id: string;
  /** @default "finder_prospect" */
  object?: "finder_prospect";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  channel: Channel;
  source: string;
  /** The domain, or the YouTube channel id */
  key: string;
  name: string;
  url: string | null;
  country: string | null;
  language: string | null;
  /** 0 to 100. Null on YouTube rows until the YouTube score is switched on. */
  score: number | null;
  fit: Fit | null;
  fitLabel: string | null;
  metrics: FinderMetric[];
  evidence: FinderEvidence[];
  isNew: boolean;
  saved: boolean;
  /** ISO-8601, UTC */
  savedAt: Date | null;
  hidden: boolean;
  /** ISO-8601, UTC */
  hiddenAt: Date | null;
  hideReason: HideReason | null;
  stage: Stage | null;
  assigneeUserId: string | null;
  listIds: string[];
  tags: string[];
  note: string | null;
  /** Revealed address. Always null on a row marked do not contact. */
  email: string | null;
  emailVerification: string | null;
  /** ISO-8601, UTC */
  emailRevealedAt: Date | null;
  doNotContact: DoNotContact | null;
  deal: Deal | null;
  /**
   * The follow-up date a teammate set, `YYYY-MM-DD`, or null. The card shows as due from the start
   * of that day (UTC).
   */
  followUpOn: string | null;
  /** ISO-8601, UTC */
  lastSeenAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** The lists this prospect is on */
  lists: List[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderProspectDetailProperties: s.Shape<FinderProspectDetail> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_prospect"), "finder_prospect"),
  brandId: s.string(),
  channel: channelSchema,
  source: s.string(),
  key: s.string(),
  name: s.string(),
  url: s.nullable(s.string()),
  country: s.nullable(s.string()),
  language: s.nullable(s.string()),
  score: s.nullable(s.int()),
  fit: s.nullable(s.lazy(() => fitSchema)),
  fitLabel: s.nullable(s.string()),
  metrics: s.array(s.lazy(() => finderMetricSchema)),
  evidence: s.array(s.lazy(() => finderEvidenceSchema)),
  isNew: s.boolean(),
  saved: s.boolean(),
  savedAt: s.nullable(s.dateTime()),
  hidden: s.boolean(),
  hiddenAt: s.nullable(s.dateTime()),
  hideReason: s.nullable(s.lazy(() => hideReasonSchema)),
  stage: s.nullable(s.lazy(() => stageSchema)),
  assigneeUserId: s.nullable(s.string()),
  listIds: s.array(s.string()),
  tags: s.array(s.string()),
  note: s.nullable(s.string()),
  email: s.nullable(s.string()),
  emailVerification: s.nullable(s.string()),
  emailRevealedAt: s.nullable(s.dateTime()),
  doNotContact: s.nullable(s.lazy(() => doNotContactSchema)),
  deal: s.nullable(s.lazy(() => dealInternalSchema)),
  followUpOn: s.nullable(s.string()),
  lastSeenAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  lists: s.array(s.lazy(() => listInternalSchema)),
  _keysMap: {
    brandId: "brand_id",
    fitLabel: "fit_label",
    isNew: "is_new",
    savedAt: "saved_at",
    hiddenAt: "hidden_at",
    hideReason: "hide_reason",
    assigneeUserId: "assignee_user_id",
    listIds: "list_ids",
    emailVerification: "email_verification",
    emailRevealedAt: "email_revealed_at",
    doNotContact: "do_not_contact",
    followUpOn: "follow_up_on",
    lastSeenAt: "last_seen_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const finderProspectDetailInternalSchema: Schema<FinderProspectDetail> =
  s.object<FinderProspectDetail>(finderProspectDetailProperties, { additionalProperties: s.json() });

export const finderProspectDetailSchema: Schema<FinderProspectDetail> = s.lazySchema(() =>
  s.object<FinderProspectDetail>(
    {
      ...finderProspectDetailProperties,
      id: s.string().check(s.pattern("^(sample_)?fdi_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
      deal: s.nullable(s.lazy(() => dealSchema)),
      lists: s.array(s.lazy(() => listSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
