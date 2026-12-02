import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatsAffiliaterailComLinksApi = {
  clicks: number;
  referrals: number;
  customers: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsAffiliaterailComLinksApiSchema: Schema<StatsAffiliaterailComLinksApi> =
  s.object<StatsAffiliaterailComLinksApi>(
    {
      clicks: s.int(),
      referrals: s.int(),
      customers: s.int(),
    },
    { additionalProperties: s.json() },
  );
