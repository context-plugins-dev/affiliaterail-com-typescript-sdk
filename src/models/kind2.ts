import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind2 = {
  Website: "website",
  Youtube: "youtube",
  Instagram: "instagram",
  Tiktok: "tiktok",
  Newsletter: "newsletter",
  Podcast: "podcast",
} as const;
export type Kind2 = (typeof Kind2)[keyof typeof Kind2] | (string & {});

export const kind2Schema: EnumSchema<Kind2> = s.enumOf<Kind2>(Kind2);
