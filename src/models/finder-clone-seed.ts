import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kind2Schema, type Kind2 } from "./kind2.js";

export type FinderCloneSeed = {
  kind: Kind2;
  /** The stable key: a host, a lower-case handle, a YouTube channel ref or a podcast id */
  key: string;
  /** A link a person can open */
  url: string;
  /** What the app calls them */
  label: string;
  /** Set when the creator came from `prospect_ids`, not a pasted link */
  prospectId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderCloneSeedSchema: Schema<FinderCloneSeed> = s.object<FinderCloneSeed>(
  {
    kind: kind2Schema,
    key: s.string(),
    url: s.string(),
    label: s.string(),
    prospectId: s.nullable(s.string()),
    _keysMap: {
      prospectId: "prospect_id",
    },
  },
  { additionalProperties: s.json() },
);
