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
import { tagCreateInternalSchema, type TagCreate } from "../models/tag-create.js";
import { tagListInternalSchema, type TagList } from "../models/tag-list.js";
import { tagUpdateInternalSchema, tagUpdateSchema, type TagUpdate } from "../models/tag-update.js";
import { tagInternalSchema, type Tag } from "../models/tag.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a tag
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Tags.DeleteV1TagsByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1TagsById(
    request: Tags.DeleteV1TagsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Tags.DeleteV1TagsByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/tags/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Tags.DeleteV1TagsByIdError,
      },
      options,
    );
  }

  /**
   * List tags
   *
   * @remarks
   * Tags are the free second axis: commission rules, campaigns, notifications and resources can all
   * target them.
   *
   * **Scope:** `read`
   *
   * @returns Tags
   *
   * @throws {@link Tags.GetV1TagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Tags(
    request: Tags.GetV1TagsRequest,
    options?: RequestOptions,
  ): ApiPromise<TagList, Tags.GetV1TagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/tags"),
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
        success: { kind: "json", schema: tagListInternalSchema },
        errorFactory: Tags.GetV1TagsError,
      },
      options,
    );
  }

  /**
   * Retrieve a tag
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The tag
   *
   * @throws {@link Tags.GetV1TagsByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1TagsById(
    request: Tags.GetV1TagsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Tag, Tags.GetV1TagsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/tags/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: tagInternalSchema },
        errorFactory: Tags.GetV1TagsByIdError,
      },
      options,
    );
  }

  /**
   * Create a tag
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The new tag
   *
   * @throws {@link Tags.PostV1TagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Tags(
    request: Tags.PostV1TagsRequest,
    options?: RequestOptions,
  ): ApiPromise<Tag, Tags.PostV1TagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/tags"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: tagCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: tagInternalSchema },
        errorFactory: Tags.PostV1TagsError,
      },
      options,
    );
  }

  /**
   * Update a tag
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The updated tag
   *
   * @throws {@link Tags.PostV1TagsByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1TagsById(
    request: Tags.PostV1TagsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Tag, Tags.PostV1TagsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/tags/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: tagUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: tagInternalSchema },
        errorFactory: Tags.PostV1TagsByIdError,
      },
      options,
    );
  }
}

export namespace Tags {
  export type DeleteV1TagsByIdRequest = {
    /** Prefixed id (`tag_…`) */
    id: string;
  };

  export const deleteV1TagsByIdRequestSchema: Schema<DeleteV1TagsByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1TagsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?tag_")),
    }),
  );

  export class DeleteV1TagsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1TagsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1TagsRequest = {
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
    /** Nothing to include on this resource */
    include?: Include;
  };

  export class GetV1TagsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1TagsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1TagsByIdRequest = {
    /** Prefixed id (`tag_…`) */
    id: string;
  };

  export const getV1TagsByIdRequestSchema: Schema<GetV1TagsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1TagsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?tag_")),
    }),
  );

  export class GetV1TagsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1TagsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1TagsRequest = {
    body: TagCreate;
  };

  export class PostV1TagsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1TagsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1TagsByIdRequest = {
    /** Prefixed id (`tag_…`) */
    id: string;
    body: TagUpdate;
  };

  export const postV1TagsByIdRequestSchema: Schema<PostV1TagsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1TagsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?tag_")),
      body: tagUpdateSchema,
    }),
  );

  export class PostV1TagsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1TagsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
