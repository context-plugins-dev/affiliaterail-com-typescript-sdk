import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClickCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** The partner handle or link value the visitor arrived with */
  value: string;
  /** @default "ref" */
  param?: string;
  landingUrl: string;
  /** Your stable identifier for this visitor; the same token across clicks makes one referral */
  visitorToken: string;
  referrer?: string;
  /** Hashed on write, never stored */
  ip?: string;
  userAgent?: string;
  country?: string;
  device?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const clickCreateProperties: s.Shape<ClickCreate> = {
  programId: s.string(),
  value: s.string(),
  param: s.defaulted(s.string(), "ref"),
  landingUrl: s.string(),
  visitorToken: s.string(),
  referrer: s.optional(s.string()),
  ip: s.optional(s.string()),
  userAgent: s.optional(s.string()),
  country: s.optional(s.string()),
  device: s.optional(s.string()),
  _keysMap: {
    programId: "program_id",
    landingUrl: "landing_url",
    visitorToken: "visitor_token",
    userAgent: "user_agent",
  },
};

export const clickCreateInternalSchema: Schema<ClickCreate> = s.object<ClickCreate>(clickCreateProperties, {
  additionalProperties: s.json(),
});

export const clickCreateSchema: Schema<ClickCreate> = s.lazySchema(() =>
  s.object<ClickCreate>(
    {
      ...clickCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      value: s.string().check(s.minLength(1)),
      landingUrl: s.string().check(s.url()),
      visitorToken: s.string().check(s.minLength(8), s.maxLength(128)),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
    },
    { additionalProperties: s.json() },
  ),
);
