import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The filters the question set. Only what the question said or plainly meant */
export type Understood = {
  topic?: string;
  country?: string;
  language?: string;
  types?: string[];
  network?: string;
  openToBrandWork?: boolean;
  promotesRival?: boolean;
  mentionsBrand?: boolean;
  postedWithinDays?: number;
  audienceMin?: number;
  audienceMax?: number;
  hasEmail?: boolean;
  couponSites?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const understoodSchema: Schema<Understood> = s.object<Understood>(
  {
    topic: s.optional(s.string()),
    country: s.optional(s.string()),
    language: s.optional(s.string()),
    types: s.optional(s.array(s.string())),
    network: s.optional(s.string()),
    openToBrandWork: s.optional(s.boolean()),
    promotesRival: s.optional(s.boolean()),
    mentionsBrand: s.optional(s.boolean()),
    postedWithinDays: s.optional(s.int()),
    audienceMin: s.optional(s.int()),
    audienceMax: s.optional(s.int()),
    hasEmail: s.optional(s.boolean()),
    couponSites: s.optional(s.boolean()),
    _keysMap: {
      openToBrandWork: "open_to_brand_work",
      promotesRival: "promotes_rival",
      mentionsBrand: "mentions_brand",
      postedWithinDays: "posted_within_days",
      audienceMin: "audience_min",
      audienceMax: "audience_max",
      hasEmail: "has_email",
      couponSites: "coupon_sites",
    },
  },
  { additionalProperties: s.json() },
);
