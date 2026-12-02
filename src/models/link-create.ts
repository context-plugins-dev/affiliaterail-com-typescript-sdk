import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinkCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  destinationUrl: string;
  /** The tracking value; defaults to the partner's handle */
  value?: string;
  param?: string;
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkCreateProperties: s.Shape<LinkCreate> = {
  programId: s.string(),
  partnerId: s.string(),
  destinationUrl: s.string(),
  value: s.optional(s.string()),
  param: s.optional(s.string()),
  label: s.optional(s.string()),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    destinationUrl: "destination_url",
  },
};

export const linkCreateInternalSchema: Schema<LinkCreate> = s.object<LinkCreate>(linkCreateProperties, {
  additionalProperties: s.json(),
});

export const linkCreateSchema: Schema<LinkCreate> = s.lazySchema(() =>
  s.object<LinkCreate>(
    {
      ...linkCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      destinationUrl: s.string().check(s.url()),
      value: s.optional(s.string().check(s.minLength(2), s.maxLength(64))),
      param: s.optional(s.string().check(s.minLength(1), s.maxLength(32))),
    },
    { additionalProperties: s.json() },
  ),
);
