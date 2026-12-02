import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { deletedInternalSchema, type Deleted } from "../models/deleted.js";
import { errorSchema, type Error } from "../models/error.js";
import { ruleCreateInternalSchema, type RuleCreate } from "../models/rule-create.js";
import { ruleListInternalSchema, type RuleList } from "../models/rule-list.js";
import { ruleRevisionListInternalSchema, type RuleRevisionList } from "../models/rule-revision-list.js";
import { ruleUpdateInternalSchema, ruleUpdateSchema, type RuleUpdate } from "../models/rule-update.js";
import { ruleInternalSchema, type Rule } from "../models/rule.js";
import {
  statusAffiliaterailComCommissionRulesApiSchema,
  type StatusAffiliaterailComCommissionRulesApi,
} from "../models/status-affiliaterail-com-commission-rules-api.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class CommissionRules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a commission rule
   *
   * @remarks
   * Commissions it produced keep their `rule_id` for the audit trail.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link CommissionRules.DeleteV1RulesByIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1RulesById(
    request: CommissionRules.DeleteV1RulesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, CommissionRules.DeleteV1RulesByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/rules/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: CommissionRules.DeleteV1RulesByIdError,
      },
      options,
    );
  }

  /**
   * List commission rules
   *
   * @remarks
   * Ordered by `priority` then specificity (partner beats group beats program-wide). Each rule
   * carries its ordered `branches`; the first matching branch wins, falling back to the rule's own
   * rate.
   *
   * **Scope:** `read`
   *
   * @returns Commission rules
   *
   * @throws {@link CommissionRules.GetV1RulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Rules(
    request: CommissionRules.GetV1RulesRequest,
    options?: RequestOptions,
  ): ApiPromise<RuleList, CommissionRules.GetV1RulesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rules"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAffiliaterailComCommissionRulesApiSchema)),
          },
          { name: "group_id", value: request.groupId, schema: s.optional(s.string()) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ruleListInternalSchema },
        errorFactory: CommissionRules.GetV1RulesError,
      },
      options,
    );
  }

  /**
   * Retrieve a commission rule
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The rule
   *
   * @throws {@link CommissionRules.GetV1RulesByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1RulesById(
    request: CommissionRules.GetV1RulesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Rule, CommissionRules.GetV1RulesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rules/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ruleInternalSchema },
        errorFactory: CommissionRules.GetV1RulesByIdError,
      },
      options,
    );
  }

  /**
   * List a rule's revisions
   *
   * @remarks
   * Every version this rule has been in, newest first. A revision holds the rule as it stood BEFORE
   * one edit, so the revisions plus the live rule are its whole history: `created_at` is the moment
   * that version stopped being true, and the version before it ran until then. A rule nobody has
   * edited has no revisions. Rate changes here are forward-only and are never grandfathered, so
   * this is a record and not an undo.
   *
   * **Scope:** `read`
   *
   * @returns Revisions, newest first
   *
   * @throws {@link CommissionRules.GetV1RulesByIdRevisionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1RulesByIdRevisions(
    request: CommissionRules.GetV1RulesByIdRevisionsRequest,
    options?: RequestOptions,
  ): ApiPromise<RuleRevisionList, CommissionRules.GetV1RulesByIdRevisionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rules/{id}/revisions"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "limit", value: request.limit, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: ruleRevisionListInternalSchema },
        errorFactory: CommissionRules.GetV1RulesByIdRevisionsError,
      },
      options,
    );
  }

  /**
   * Create a commission rule
   *
   * @remarks
   * Counts against the plan's commission-rule quota. Scope to a group or a partner, not both.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The new rule
   *
   * @throws {@link CommissionRules.PostV1RulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Rules(
    request: CommissionRules.PostV1RulesRequest,
    options?: RequestOptions,
  ): ApiPromise<Rule, CommissionRules.PostV1RulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/rules"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: ruleCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: ruleInternalSchema },
        errorFactory: CommissionRules.PostV1RulesError,
      },
      options,
    );
  }

  /**
   * Update a commission rule
   *
   * @remarks
   * Send the whole rule. `branches` replaces the list: branches with an `id` are kept (and the
   * commissions citing them keep pointing at them), the rest are created, omitted ones are deleted.
   *
   * **Scope:** `commissions:write` (or `write`)
   *
   * @returns The updated rule
   *
   * @throws {@link CommissionRules.PostV1RulesByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1RulesById(
    request: CommissionRules.PostV1RulesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Rule, CommissionRules.PostV1RulesByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/rules/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: ruleUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: ruleInternalSchema },
        errorFactory: CommissionRules.PostV1RulesByIdError,
      },
      options,
    );
  }
}

export namespace CommissionRules {
  export type DeleteV1RulesByIdRequest = {
    /** Prefixed id (`flw_…`) */
    id: string;
  };

  export const deleteV1RulesByIdRequestSchema: Schema<DeleteV1RulesByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1RulesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?flw_")),
    }),
  );

  export class DeleteV1RulesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1RulesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1RulesRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: group, partner */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    status?: StatusAffiliaterailComCommissionRulesApi;
    groupId?: string;
    partnerId?: string;
  };

  export class GetV1RulesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1RulesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1RulesByIdRequest = {
    /** Prefixed id (`flw_…`) */
    id: string;
    /** Relations to embed: group, partner */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1RulesByIdRequestSchema: Schema<GetV1RulesByIdRequest> = s.lazySchema(() =>
    s.object<GetV1RulesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?flw_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1RulesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1RulesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1RulesByIdRevisionsRequest = {
    /** Prefixed id (`flw_…`) */
    id: string;
    /** 1 to 100, default 25 */
    limit?: string;
  };

  export const getV1RulesByIdRevisionsRequestSchema: Schema<GetV1RulesByIdRevisionsRequest> = s.lazySchema(
    () =>
      s.object<GetV1RulesByIdRevisionsRequest>({
        id: s.string().check(s.pattern("^(sample_)?flw_")),
        limit: s.optional(s.string()),
      }),
  );

  export class GetV1RulesByIdRevisionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1RulesByIdRevisionsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1RulesRequest = {
    body: RuleCreate;
  };

  export class PostV1RulesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1RulesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1RulesByIdRequest = {
    /** Prefixed id (`flw_…`) */
    id: string;
    body: RuleUpdate;
  };

  export const postV1RulesByIdRequestSchema: Schema<PostV1RulesByIdRequest> = s.lazySchema(() =>
    s.object<PostV1RulesByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?flw_")),
      body: ruleUpdateSchema,
    }),
  );

  export class PostV1RulesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1RulesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
