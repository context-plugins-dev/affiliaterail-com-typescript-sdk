import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindAffiliaterailComRecruitAffiliatesAiApi = {
  Email: "email",
  Domain: "domain",
  YoutubeChannel: "youtube_channel",
} as const;
export type KindAffiliaterailComRecruitAffiliatesAiApi =
  | (typeof KindAffiliaterailComRecruitAffiliatesAiApi)[keyof typeof KindAffiliaterailComRecruitAffiliatesAiApi]
  | (string & {});

export const kindAffiliaterailComRecruitAffiliatesAiApiSchema: EnumSchema<KindAffiliaterailComRecruitAffiliatesAiApi> =
  s.enumOf<KindAffiliaterailComRecruitAffiliatesAiApi>(KindAffiliaterailComRecruitAffiliatesAiApi);
