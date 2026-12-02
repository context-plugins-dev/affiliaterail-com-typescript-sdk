import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statsAffiliaterailComLinksApiSchema,
  type StatsAffiliaterailComLinksApi,
} from "./stats-affiliaterail-com-links-api.js";

export type Link = {
  /** Prefixed id (`lnk_…`) */
  id: string;
  /** @default "link" */
  object?: "link";
  /** Prefixed id (`part_…`) */
  partnerId: string;
  param: string;
  value: string;
  destinationUrl: string;
  /** The destination with the tracking parameter applied */
  url: string;
  shortUrl: string | null;
  shortSlug: string | null;
  shortDomain: string | null;
  label: string | null;
  rateOverride?: Record<string, unknown>;
  stats?: StatsAffiliaterailComLinksApi;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkProperties: s.Shape<Link> = {
  id: s.string(),
  object: s.defaulted(s.literal("link"), "link"),
  partnerId: s.string(),
  param: s.string(),
  value: s.string(),
  destinationUrl: s.string(),
  url: s.string(),
  shortUrl: s.nullable(s.string()),
  shortSlug: s.nullable(s.string()),
  shortDomain: s.nullable(s.string()),
  label: s.nullable(s.string()),
  rateOverride: s.optional(s.record(s.string(), s.unknown())),
  stats: s.optional(s.lazy(() => statsAffiliaterailComLinksApiSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    partnerId: "partner_id",
    destinationUrl: "destination_url",
    shortUrl: "short_url",
    shortSlug: "short_slug",
    shortDomain: "short_domain",
    rateOverride: "rate_override",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const linkInternalSchema: Schema<Link> = s.object<Link>(linkProperties, {
  additionalProperties: s.json(),
});

export const linkSchema: Schema<Link> = s.lazySchema(() =>
  s.object<Link>(
    {
      ...linkProperties,
      id: s.string().check(s.pattern("^(sample_)?lnk_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
    },
    { additionalProperties: s.json() },
  ),
);
