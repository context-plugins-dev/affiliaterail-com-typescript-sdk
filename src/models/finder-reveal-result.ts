import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverabilitySchema, type Deliverability } from "./deliverability.js";
import { verificationSchema, type Verification } from "./verification.js";

export type FinderRevealResult = {
  /** @default "finder_email_reveal" */
  object?: "finder_email_reveal";
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  /** True when a usable address came back, or the prospect already had one */
  found: boolean;
  email: string | null;
  /** `unverified` covers catch-all domains too */
  verification: Verification | null;
  /** Deprecated. Always null. We no longer report where an address was found. */
  source: string | null;
  /** True when this call spent one email credit */
  charged: boolean;
  /** True when the credit was spent and then given back because nothing usable came back */
  refunded: boolean;
  alreadyRevealed: boolean;
  /** Why nothing was found: `no_result`, `invalid`, `provider_failure`, `timeout` or `budget` */
  reasonCode: string | null;
  /** The same, as a sentence you can show a person */
  reason: string | null;
  livemode: boolean;
  /**
   * What we know about whether the address takes mail: `verified` (the mail server accepted it),
   * `catch_all` (the server accepts every address, so it may still bounce), `mx_ok` (not checked
   * itself, but its domain has a mail server), `unchecked` (nothing checked, or the check timed
   * out) or `invalid`. Null when nothing was found.
   */
  deliverability: Deliverability | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderRevealResultProperties: s.Shape<FinderRevealResult> = {
  object: s.defaulted(s.literal("finder_email_reveal"), "finder_email_reveal"),
  prospectId: s.string(),
  found: s.boolean(),
  email: s.nullable(s.string()),
  verification: s.nullable(s.lazy(() => verificationSchema)),
  source: s.nullable(s.string()),
  charged: s.boolean(),
  refunded: s.boolean(),
  alreadyRevealed: s.boolean(),
  reasonCode: s.nullable(s.string()),
  reason: s.nullable(s.string()),
  livemode: s.boolean(),
  deliverability: s.nullable(s.lazy(() => deliverabilitySchema)),
  _keysMap: {
    prospectId: "prospect_id",
    alreadyRevealed: "already_revealed",
    reasonCode: "reason_code",
  },
};

export const finderRevealResultInternalSchema: Schema<FinderRevealResult> = s.object<FinderRevealResult>(
  finderRevealResultProperties,
  { additionalProperties: s.json() },
);

export const finderRevealResultSchema: Schema<FinderRevealResult> = s.lazySchema(() =>
  s.object<FinderRevealResult>(
    {
      ...finderRevealResultProperties,
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
    },
    { additionalProperties: s.json() },
  ),
);
