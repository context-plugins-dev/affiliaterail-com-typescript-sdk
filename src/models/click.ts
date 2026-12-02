import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Click = {
  /** Prefixed id (`clk_…`) */
  id: string;
  /** @default "click" */
  object?: "click";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Prefixed id (`lnk_…`) */
  linkId: string | null;
  /** Prefixed id (`ref_…`) */
  referralId: string | null;
  userAgent: string | null;
  referer: string | null;
  country: string | null;
  device: string | null;
  landingUrl: string | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clickProperties: s.Shape<Click> = {
  id: s.string(),
  object: s.defaulted(s.literal("click"), "click"),
  programId: s.string(),
  partnerId: s.string(),
  linkId: s.nullable(s.string()),
  referralId: s.nullable(s.string()),
  userAgent: s.nullable(s.string()),
  referer: s.nullable(s.string()),
  country: s.nullable(s.string()),
  device: s.nullable(s.string()),
  landingUrl: s.nullable(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    linkId: "link_id",
    referralId: "referral_id",
    userAgent: "user_agent",
    landingUrl: "landing_url",
    createdAt: "created_at",
  },
};

export const clickInternalSchema: Schema<Click> = s.object<Click>(clickProperties, {
  additionalProperties: s.json(),
});

export const clickSchema: Schema<Click> = s.lazySchema(() =>
  s.object<Click>(
    {
      ...clickProperties,
      id: s.string().check(s.pattern("^(sample_)?clk_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      linkId: s.nullable(s.string().check(s.pattern("^(sample_)?lnk_"))),
      referralId: s.nullable(s.string().check(s.pattern("^(sample_)?ref_"))),
    },
    { additionalProperties: s.json() },
  ),
);
