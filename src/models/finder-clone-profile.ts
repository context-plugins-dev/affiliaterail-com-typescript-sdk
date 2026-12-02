import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderCloneProfileBodyInternalSchema,
  finderCloneProfileBodySchema,
  type FinderCloneProfileBody,
} from "./finder-clone-profile-body.js";
import { finderCloneSeedSchema, type FinderCloneSeed } from "./finder-clone-seed.js";
import { rejectedSchema, type Rejected } from "./rejected.js";

export type FinderCloneProfile = {
  /** @default "finder_clone_profile" */
  object?: "finder_clone_profile";
  /** The creators read, at most ten */
  seeds: FinderCloneSeed[];
  /** Lines that aren't a creator we can read, and why */
  rejected: Rejected[];
  /** Advice on the number of creators: three to seven works best */
  warning: string | null;
  /** Labels of creators we couldn't read. The profile is written from the rest. */
  unread: string[];
  /**
   * False when the profile has no topic, brand or hashtag, so a search would find nothing. Edit it
   * before you start one.
   */
  searchable: boolean;
  profile: FinderCloneProfileBody;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCloneProfileProperties: s.Shape<FinderCloneProfile> = {
  object: s.defaulted(s.literal("finder_clone_profile"), "finder_clone_profile"),
  seeds: s.array(s.lazy(() => finderCloneSeedSchema)),
  rejected: s.array(s.lazy(() => rejectedSchema)),
  warning: s.nullable(s.string()),
  unread: s.array(s.string()),
  searchable: s.boolean(),
  profile: finderCloneProfileBodyInternalSchema,
};

export const finderCloneProfileInternalSchema: Schema<FinderCloneProfile> = s.object<FinderCloneProfile>(
  finderCloneProfileProperties,
  { additionalProperties: s.json() },
);

export const finderCloneProfileSchema: Schema<FinderCloneProfile> = s.lazySchema(() =>
  s.object<FinderCloneProfile>(
    {
      ...finderCloneProfileProperties,
      profile: finderCloneProfileBodySchema,
    },
    { additionalProperties: s.json() },
  ),
);
