import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandInternalSchema, brandSchema, type Brand } from "./brand.js";
import { platformSchema, type Platform } from "./platform.js";
import { sizeBandSchema, type SizeBand } from "./size-band.js";

export type FinderCloneProfileBody = {
  /**
   * Two to six things they make content about, in the words a viewer would search. Each one becomes
   * a website and a YouTube search.
   */
  topics: string[];
  /** Who watches or reads them, in one line */
  audience: string;
  /** Reviews, tutorials, comparisons and so on */
  formats: string[];
  platforms: Platform[];
  /** Brands they already promote. The search also looks for others who promote them. */
  brands: Brand[];
  /** nano is under 10k followers, micro 10k to 100k, mid 100k to 1m, macro over 1m */
  sizeBand: SizeBand;
  /** Two-letter language code */
  language: string;
  /** Without the #. Each one becomes an Instagram and TikTok search. */
  hashtags: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCloneProfileBodyProperties: s.Shape<FinderCloneProfileBody> = {
  topics: s.array(s.string()),
  audience: s.string(),
  formats: s.array(s.string()),
  platforms: s.array(s.lazy(() => platformSchema)),
  brands: s.array(s.lazy(() => brandInternalSchema)),
  sizeBand: sizeBandSchema,
  language: s.string(),
  hashtags: s.array(s.string()),
  _keysMap: {
    sizeBand: "size_band",
  },
};

export const finderCloneProfileBodyInternalSchema: Schema<FinderCloneProfileBody> =
  s.object<FinderCloneProfileBody>(finderCloneProfileBodyProperties, { additionalProperties: s.json() });

export const finderCloneProfileBodySchema: Schema<FinderCloneProfileBody> = s.lazySchema(() =>
  s.object<FinderCloneProfileBody>(
    {
      ...finderCloneProfileBodyProperties,
      topics: s.array(s.string().check(s.maxLength(60))).check(s.maxLength(6)),
      audience: s.string().check(s.maxLength(200)),
      formats: s.array(s.string().check(s.maxLength(30))).check(s.maxLength(5)),
      brands: s.array(s.lazy(() => brandSchema)).check(s.maxLength(8)),
      language: s.string().check(s.minLength(2), s.maxLength(2)),
      hashtags: s.array(s.string().check(s.maxLength(40))).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
