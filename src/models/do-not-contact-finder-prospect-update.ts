import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonDoNotContactSchema, type ReasonDoNotContact } from "./reason-do-not-contact.js";

/**
 * Marks this person do not contact across the organization. Lifting the mark is done in the app.
 */
export type DoNotContactFinderProspectUpdate = {
  reason: ReasonDoNotContact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const doNotContactFinderProspectUpdateSchema: Schema<DoNotContactFinderProspectUpdate> =
  s.object<DoNotContactFinderProspectUpdate>(
    {
      reason: reasonDoNotContactSchema,
    },
    { additionalProperties: s.json() },
  );
