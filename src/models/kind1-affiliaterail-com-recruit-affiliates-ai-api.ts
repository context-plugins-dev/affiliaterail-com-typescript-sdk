import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind1AffiliaterailComRecruitAffiliatesAiApi = {
  Email: "email",
  Search: "search",
} as const;
export type Kind1AffiliaterailComRecruitAffiliatesAiApi =
  | (typeof Kind1AffiliaterailComRecruitAffiliatesAiApi)[keyof typeof Kind1AffiliaterailComRecruitAffiliatesAiApi]
  | (string & {});

export const kind1AffiliaterailComRecruitAffiliatesAiApiSchema: EnumSchema<Kind1AffiliaterailComRecruitAffiliatesAiApi> =
  s.enumOf<Kind1AffiliaterailComRecruitAffiliatesAiApi>(Kind1AffiliaterailComRecruitAffiliatesAiApi);
