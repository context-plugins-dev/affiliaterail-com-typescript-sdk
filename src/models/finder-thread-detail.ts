import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderThreadMessageSchema, type FinderThreadMessage } from "./finder-thread-message.js";
import { lastDirectionSchema, type LastDirection } from "./last-direction.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderThreadDetail = {
  /** Prefixed id (`fth_…`) */
  id: string;
  /** @default "finder_thread" */
  object?: "finder_thread";
  /** The matched prospect, or null when the reply matches nobody yet */
  prospectId: string | null;
  name: string | null;
  inboxId: string | null;
  inboxAddress: string;
  /** Null once the 30-day mail expiry has cleared it */
  subject: string | null;
  /**
   * What their latest message was: `positive`, `question`, `not_now`, `negative`, `wrong_person` or
   * `angry`. Null if they haven't written.
   */
  replyKind: string | null;
  lastDirection: LastDirection | null;
  /** ISO-8601, UTC */
  lastMessageAt: Date | null;
  messageCount: number;
  needsReply: boolean;
  /** ISO-8601, UTC */
  snoozedUntil: Date | null;
  /** ISO-8601, UTC */
  handledAt: Date | null;
  stage: Stage | null;
  ownerUserId: string | null;
  campaignId: string | null;
  /** Oldest first. The API never returns message bodies: read them in the Mailroom. */
  messages: FinderThreadMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderThreadDetailProperties: s.Shape<FinderThreadDetail> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_thread"), "finder_thread"),
  prospectId: s.nullable(s.string()),
  name: s.nullable(s.string()),
  inboxId: s.nullable(s.string()),
  inboxAddress: s.string(),
  subject: s.nullable(s.string()),
  replyKind: s.nullable(s.string()),
  lastDirection: s.nullable(s.lazy(() => lastDirectionSchema)),
  lastMessageAt: s.nullable(s.dateTime()),
  messageCount: s.int(),
  needsReply: s.boolean(),
  snoozedUntil: s.nullable(s.dateTime()),
  handledAt: s.nullable(s.dateTime()),
  stage: s.nullable(s.lazy(() => stageSchema)),
  ownerUserId: s.nullable(s.string()),
  campaignId: s.nullable(s.string()),
  messages: s.array(s.lazy(() => finderThreadMessageSchema)),
  _keysMap: {
    prospectId: "prospect_id",
    inboxId: "inbox_id",
    inboxAddress: "inbox_address",
    replyKind: "reply_kind",
    lastDirection: "last_direction",
    lastMessageAt: "last_message_at",
    messageCount: "message_count",
    needsReply: "needs_reply",
    snoozedUntil: "snoozed_until",
    handledAt: "handled_at",
    ownerUserId: "owner_user_id",
    campaignId: "campaign_id",
  },
};

export const finderThreadDetailInternalSchema: Schema<FinderThreadDetail> = s.object<FinderThreadDetail>(
  finderThreadDetailProperties,
  { additionalProperties: s.json() },
);

export const finderThreadDetailSchema: Schema<FinderThreadDetail> = s.lazySchema(() =>
  s.object<FinderThreadDetail>(
    {
      ...finderThreadDetailProperties,
      id: s.string().check(s.pattern("^(sample_)?fth_")),
    },
    { additionalProperties: s.json() },
  ),
);
