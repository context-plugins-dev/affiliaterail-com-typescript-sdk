import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `saved` terms can change. `agreed` and `activated` are frozen. */
export const StatusAffiliaterailComRecruitAffiliatesAiApi = {
  Saved: "saved",
  Agreed: "agreed",
  Activated: "activated",
} as const;
export type StatusAffiliaterailComRecruitAffiliatesAiApi =
  | (typeof StatusAffiliaterailComRecruitAffiliatesAiApi)[keyof typeof StatusAffiliaterailComRecruitAffiliatesAiApi]
  | (string & {});

export const statusAffiliaterailComRecruitAffiliatesAiApiSchema: EnumSchema<StatusAffiliaterailComRecruitAffiliatesAiApi> =
  s.enumOf<StatusAffiliaterailComRecruitAffiliatesAiApi>(StatusAffiliaterailComRecruitAffiliatesAiApi);
