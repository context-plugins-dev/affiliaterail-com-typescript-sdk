import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  doNotContactFinderProspectUpdateSchema,
  type DoNotContactFinderProspectUpdate,
} from "./do-not-contact-finder-prospect-update.js";

export type FinderProspectUpdate = {
  /** A teammate's user id, or null for nobody */
  assigneeUserId?: string | null;
  /** Replaces the tags. At most 12, each up to 40 characters. */
  tags?: string[];
  /**
   * Adds a note to the prospect's thread, from whoever made the key. An empty note or null changes
   * nothing. `POST /prospects/{id}/notes` does the same and lets you pick the author.
   */
  note?: string | null;
  /**
   * Marks this person do not contact across the organization. Lifting the mark is done in the app.
   */
  doNotContact?: DoNotContactFinderProspectUpdate;
  /** A follow-up date, `YYYY-MM-DD`, or null to clear it. Saved prospects only. */
  followUpOn?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderProspectUpdateProperties: s.Shape<FinderProspectUpdate> = {
  assigneeUserId: s.optionalNullable(s.string()),
  tags: s.optional(s.array(s.string())),
  note: s.optionalNullable(s.string()),
  doNotContact: s.optional(s.lazy(() => doNotContactFinderProspectUpdateSchema)),
  followUpOn: s.optionalNullable(s.string()),
  _keysMap: {
    assigneeUserId: "assignee_user_id",
    doNotContact: "do_not_contact",
    followUpOn: "follow_up_on",
  },
};

export const finderProspectUpdateInternalSchema: Schema<FinderProspectUpdate> =
  s.object<FinderProspectUpdate>(finderProspectUpdateProperties, { additionalProperties: s.json() });

export const finderProspectUpdateSchema: Schema<FinderProspectUpdate> = s.lazySchema(() =>
  s.object<FinderProspectUpdate>(
    {
      ...finderProspectUpdateProperties,
      tags: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(12))),
      note: s.optionalNullable(s.string().check(s.maxLength(5000))),
      followUpOn: s.optionalNullable(s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$"))),
    },
    { additionalProperties: s.json() },
  ),
);
