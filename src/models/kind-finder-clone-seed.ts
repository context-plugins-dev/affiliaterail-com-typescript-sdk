import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindFinderCloneSeed = {
  Website: "website",
  Youtube: "youtube",
  Instagram: "instagram",
  Tiktok: "tiktok",
  Newsletter: "newsletter",
  Podcast: "podcast",
} as const;
export type KindFinderCloneSeed =
  | (typeof KindFinderCloneSeed)[keyof typeof KindFinderCloneSeed]
  | (string & {});

export const kindFinderCloneSeedSchema: EnumSchema<KindFinderCloneSeed> =
  s.enumOf<KindFinderCloneSeed>(KindFinderCloneSeed);
