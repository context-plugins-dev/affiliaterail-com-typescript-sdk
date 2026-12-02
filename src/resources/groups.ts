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
import { groupCreateInternalSchema, type GroupCreate } from "../models/group-create.js";
import { groupListInternalSchema, type GroupList } from "../models/group-list.js";
import { groupUpdateInternalSchema, groupUpdateSchema, type GroupUpdate } from "../models/group-update.js";
import { groupInternalSchema, type Group } from "../models/group.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Groups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a group
   *
   * @remarks
   * Partners in it are left without a group; commission rules scoped to it are deleted with it. The
   * default group cannot be deleted.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Groups.DeleteV1GroupsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1GroupsById(
    request: Groups.DeleteV1GroupsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Groups.DeleteV1GroupsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/groups/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Groups.DeleteV1GroupsByIdError,
      },
      options,
    );
  }

  /**
   * List groups
   *
   * @remarks
   * A group is the commission and approval axis: commission rules scope to it. Presentation and
   * tags are separate, so one group never has to carry seven concerns.
   *
   * **Scope:** `read`
   *
   * @returns Groups
   *
   * @throws {@link Groups.GetV1GroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Groups(
    request: Groups.GetV1GroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<GroupList, Groups.GetV1GroupsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/groups"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: groupListInternalSchema },
        errorFactory: Groups.GetV1GroupsError,
      },
      options,
    );
  }

  /**
   * Retrieve a group
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The group
   *
   * @throws {@link Groups.GetV1GroupsByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1GroupsById(
    request: Groups.GetV1GroupsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Group, Groups.GetV1GroupsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/groups/{id}"),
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
        success: { kind: "json", schema: groupInternalSchema },
        errorFactory: Groups.GetV1GroupsByIdError,
      },
      options,
    );
  }

  /**
   * Create a group
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The new group
   *
   * @throws {@link Groups.PostV1GroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Groups(
    request: Groups.PostV1GroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<Group, Groups.PostV1GroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/groups"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: groupCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: groupInternalSchema },
        errorFactory: Groups.PostV1GroupsError,
      },
      options,
    );
  }

  /**
   * Update a group
   *
   * @remarks
   * `is_default: true` makes this the group new partners land in and clears the flag on the
   * previous default.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The updated group
   *
   * @throws {@link Groups.PostV1GroupsByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1GroupsById(
    request: Groups.PostV1GroupsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Group, Groups.PostV1GroupsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/groups/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: groupUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: groupInternalSchema },
        errorFactory: Groups.PostV1GroupsByIdError,
      },
      options,
    );
  }
}

export namespace Groups {
  export type DeleteV1GroupsByIdRequest = {
    /** Prefixed id (`grp_…`) */
    id: string;
  };

  export const deleteV1GroupsByIdRequestSchema: Schema<DeleteV1GroupsByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1GroupsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?grp_")),
    }),
  );

  export class DeleteV1GroupsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1GroupsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1GroupsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** No relations on this resource */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
  };

  export class GetV1GroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1GroupsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1GroupsByIdRequest = {
    /** Prefixed id (`grp_…`) */
    id: string;
    /** No relations on this resource */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
  };

  export const getV1GroupsByIdRequestSchema: Schema<GetV1GroupsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1GroupsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?grp_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1GroupsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1GroupsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1GroupsRequest = {
    body: GroupCreate;
  };

  export class PostV1GroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1GroupsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1GroupsByIdRequest = {
    /** Prefixed id (`grp_…`) */
    id: string;
    body: GroupUpdate;
  };

  export const postV1GroupsByIdRequestSchema: Schema<PostV1GroupsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1GroupsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?grp_")),
      body: groupUpdateSchema,
    }),
  );

  export class PostV1GroupsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1GroupsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
