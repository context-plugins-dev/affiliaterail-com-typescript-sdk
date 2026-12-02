import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatsAffiliaterailComMessagingApi = {
  total: number;
  queued: number;
  sent: number;
  failed: number;
  opened: number;
  skipped: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsAffiliaterailComMessagingApiSchema: Schema<StatsAffiliaterailComMessagingApi> =
  s.object<StatsAffiliaterailComMessagingApi>(
    {
      total: s.int(),
      queued: s.int(),
      sent: s.int(),
      failed: s.int(),
      opened: s.int(),
      skipped: s.int(),
    },
    { additionalProperties: s.json() },
  );
