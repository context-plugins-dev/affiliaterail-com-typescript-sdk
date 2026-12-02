import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderEvidence = {
  url: string | null;
  title: string | null;
  contentType: string | null;
  /** ISO-8601, UTC */
  publishedAt: Date | null;
  competitorsNamed: string[];
  promotesAt: string | null;
  rankOrViews: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderEvidenceSchema: Schema<FinderEvidence> = s.object<FinderEvidence>(
  {
    url: s.nullable(s.string()),
    title: s.nullable(s.string()),
    contentType: s.nullable(s.string()),
    publishedAt: s.nullable(s.dateTime()),
    competitorsNamed: s.array(s.string()),
    promotesAt: s.nullable(s.string()),
    rankOrViews: s.nullable(s.float64()),
    _keysMap: {
      contentType: "content_type",
      publishedAt: "published_at",
      competitorsNamed: "competitors_named",
      promotesAt: "promotes_at",
      rankOrViews: "rank_or_views",
    },
  },
  { additionalProperties: s.json() },
);
