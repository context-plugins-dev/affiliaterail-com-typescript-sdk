import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderCampaignCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  name: string;
  /** One of your connected inboxes, from `GET /settings` */
  inboxId: string;
  /** Who to email: a list. Leave out for everyone saved and not yet contacted. */
  listId?: string;
  /**
   * Who to email: a segment, as it matches when the campaign is checked. Send `list_id` or
   * `segment_id`, not both.
   */
  segmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCampaignCreateProperties: s.Shape<FinderCampaignCreate> = {
  brandId: s.optional(s.string()),
  name: s.string(),
  inboxId: s.string(),
  listId: s.optional(s.string()),
  segmentId: s.optional(s.string()),
  _keysMap: {
    brandId: "brand_id",
    inboxId: "inbox_id",
    listId: "list_id",
    segmentId: "segment_id",
  },
};

export const finderCampaignCreateInternalSchema: Schema<FinderCampaignCreate> =
  s.object<FinderCampaignCreate>(finderCampaignCreateProperties, { additionalProperties: s.json() });

export const finderCampaignCreateSchema: Schema<FinderCampaignCreate> = s.lazySchema(() =>
  s.object<FinderCampaignCreate>(
    {
      ...finderCampaignCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      name: s.string().check(s.minLength(1), s.maxLength(80)),
      inboxId: s.string().check(s.pattern("^(sample_)?fin_")),
      listId: s.optional(s.string().check(s.pattern("^(sample_)?fls_"))),
      segmentId: s.optional(s.string().check(s.pattern("^(sample_)?fseg_"))),
    },
    { additionalProperties: s.json() },
  ),
);
