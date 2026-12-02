import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSnapshotInternalSchema, ruleSnapshotSchema, type RuleSnapshot } from "./rule-snapshot.js";

export type RuleRevision = {
  /** Prefixed id (`flr_…`) */
  id: string;
  /** @default "rule_revision" */
  object?: "rule_revision";
  /** Prefixed id (`flw_…`) */
  ruleId: string;
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** The rule as it was BEFORE this edit */
  snapshot: RuleSnapshot;
  /**
   * The signed-in merchant who saved the edit, or null when it came from the API, an import or a
   * job
   */
  changedBy: string | null;
  /** When this version stopped being true, which is when the edit that replaced it was saved */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const ruleRevisionProperties: s.Shape<RuleRevision> = {
  id: s.string(),
  object: s.defaulted(s.literal("rule_revision"), "rule_revision"),
  ruleId: s.string(),
  programId: s.string(),
  snapshot: ruleSnapshotInternalSchema,
  changedBy: s.nullable(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    ruleId: "rule_id",
    programId: "program_id",
    changedBy: "changed_by",
    createdAt: "created_at",
  },
};

export const ruleRevisionInternalSchema: Schema<RuleRevision> = s.object<RuleRevision>(
  ruleRevisionProperties,
  { additionalProperties: s.json() },
);

export const ruleRevisionSchema: Schema<RuleRevision> = s.lazySchema(() =>
  s.object<RuleRevision>(
    {
      ...ruleRevisionProperties,
      id: s.string().check(s.pattern("^(sample_)?flr_")),
      ruleId: s.string().check(s.pattern("^(sample_)?flw_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      snapshot: ruleSnapshotSchema,
      changedBy: s.nullable(s.string().check(s.pattern("^(sample_)?usr_"))),
    },
    { additionalProperties: s.json() },
  ),
);
