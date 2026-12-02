import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorSchema, type Actor } from "./actor.js";

export type FinderActivity = {
  /** `fact_...` */
  id: string;
  /** @default "finder_activity" */
  object?: "finder_activity";
  /**
   * What happened, like `stage.moved`, `note.added` or `reply.received`. The list is in the API
   * guide.
   */
  verb: string;
  actor: Actor;
  prospectId: string | null;
  prospectName: string | null;
  campaignId: string | null;
  dealId: string | null;
  /** Small context: a stage pair, a reply kind, a count. Only the keys the API guide lists. */
  data: Record<string, unknown>;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderActivitySchema: Schema<FinderActivity> = s.object<FinderActivity>(
  {
    id: s.string(),
    object: s.defaulted(s.literal("finder_activity"), "finder_activity"),
    verb: s.string(),
    actor: actorSchema,
    prospectId: s.nullable(s.string()),
    prospectName: s.nullable(s.string()),
    campaignId: s.nullable(s.string()),
    dealId: s.nullable(s.string()),
    data: s.record(s.string(), s.unknown()),
    createdAt: s.dateTime(),
    _keysMap: {
      prospectId: "prospect_id",
      prospectName: "prospect_name",
      campaignId: "campaign_id",
      dealId: "deal_id",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
