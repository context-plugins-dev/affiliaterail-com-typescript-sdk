import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Platform = {
  Website: "website",
  Youtube: "youtube",
  Instagram: "instagram",
  Tiktok: "tiktok",
  Newsletter: "newsletter",
  Podcast: "podcast",
} as const;
export type Platform = (typeof Platform)[keyof typeof Platform] | (string & {});

export const platformSchema: EnumSchema<Platform> = s.enumOf<Platform>(Platform);
