import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderListMembers = {
  /** 1 to 100 prospect ids */
  ids: string[];
  /** true adds them, false takes them off. Only saved prospects can be on a list. @default true */
  on?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderListMembersProperties: s.Shape<FinderListMembers> = {
  ids: s.array(s.string()),
  on: s.defaulted(s.boolean(), true),
};

export const finderListMembersInternalSchema: Schema<FinderListMembers> = s.object<FinderListMembers>(
  finderListMembersProperties,
  { additionalProperties: s.json() },
);

export const finderListMembersSchema: Schema<FinderListMembers> = s.lazySchema(() =>
  s.object<FinderListMembers>(
    {
      ...finderListMembersProperties,
      ids: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.minLength(1), s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
