import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandInternalSchema, brandSchema, type Brand } from "./brand.js";
import { platformSchema, type Platform } from "./platform.js";
import { sizeBandSchema, type SizeBand } from "./size-band.js";

/**
 * The profile to search on, edited or as `clone-profile` wrote it. Leave it out and the creators
 * are read again first, which costs nothing.
 */
export type Profile = {
  /**
   * Two to six things they make content about, in the words a viewer would search. Each one becomes
   * a website and a YouTube search.
   */
  topics?: string[];
  /** Who watches or reads them, in one line */
  audience?: string;
  /** Reviews, tutorials, comparisons and so on */
  formats?: string[];
  platforms?: Platform[];
  /** Brands they already promote. The search also looks for others who promote them. */
  brands?: Brand[];
  /** nano is under 10k followers, micro 10k to 100k, mid 100k to 1m, macro over 1m */
  sizeBand?: SizeBand;
  /** Two-letter language code */
  language?: string;
  /** Without the #. Each one becomes an Instagram and TikTok search. */
  hashtags?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileProperties: s.Shape<Profile> = {
  topics: s.optional(s.array(s.string())),
  audience: s.optional(s.string()),
  formats: s.optional(s.array(s.string())),
  platforms: s.optional(s.array(s.lazy(() => platformSchema))),
  brands: s.optional(s.array(s.lazy(() => brandInternalSchema))),
  sizeBand: s.optional(s.lazy(() => sizeBandSchema)),
  language: s.optional(s.string()),
  hashtags: s.optional(s.array(s.string())),
  _keysMap: {
    sizeBand: "size_band",
  },
};

export const profileInternalSchema: Schema<Profile> = s.object<Profile>(profileProperties, {
  additionalProperties: s.json(),
});

export const profileSchema: Schema<Profile> = s.lazySchema(() =>
  s.object<Profile>(
    {
      ...profileProperties,
      topics: s.optional(s.array(s.string().check(s.maxLength(60))).check(s.maxLength(6))),
      audience: s.optional(s.string().check(s.maxLength(200))),
      formats: s.optional(s.array(s.string().check(s.maxLength(30))).check(s.maxLength(5))),
      brands: s.optional(s.array(s.lazy(() => brandSchema)).check(s.maxLength(8))),
      language: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      hashtags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(5))),
    },
    { additionalProperties: s.json() },
  ),
);
