import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sizePreferenceSchema, type SizePreference } from "./size-preference.js";
import { strictnessSchema, type Strictness } from "./strictness.js";

export type FinderTargeting = {
  sizePreference: SizePreference;
  /** ISO 3166-1 alpha-2, upper case */
  targetCountries: string[];
  /** `boost` ranks target countries higher; `hide` leaves known other countries out of Discover */
  strictness: Strictness;
  /** ISO 639-1 */
  languages: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderTargetingProperties: s.Shape<FinderTargeting> = {
  sizePreference: sizePreferenceSchema,
  targetCountries: s.array(s.string()),
  strictness: strictnessSchema,
  languages: s.array(s.string()),
  _keysMap: {
    sizePreference: "size_preference",
    targetCountries: "target_countries",
  },
};

export const finderTargetingInternalSchema: Schema<FinderTargeting> = s.object<FinderTargeting>(
  finderTargetingProperties,
  { additionalProperties: s.json() },
);

export const finderTargetingSchema: Schema<FinderTargeting> = s.lazySchema(() =>
  s.object<FinderTargeting>(
    {
      ...finderTargetingProperties,
      targetCountries: s.array(s.string().check(s.minLength(2), s.maxLength(2))),
      languages: s.array(s.string().check(s.minLength(2), s.maxLength(2))),
    },
    { additionalProperties: s.json() },
  ),
);
