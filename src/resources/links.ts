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
import { linkCreateInternalSchema, type LinkCreate } from "../models/link-create.js";
import { linkListInternalSchema, type LinkList } from "../models/link-list.js";
import { linkUpdateInternalSchema, linkUpdateSchema, type LinkUpdate } from "../models/link-update.js";
import { linkInternalSchema, type Link } from "../models/link.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Links {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a link
   *
   * @remarks
   * The link stops being listed and cannot be retrieved again. The URL itself keeps redirecting for
   * anyone still holding it, and its click history stays grouped under it, because deleting a link
   * a partner has already published would break a promise they made to their own audience.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Links.DeleteV1LinksByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1LinksById(
    request: Links.DeleteV1LinksByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Links.DeleteV1LinksByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/links/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Links.DeleteV1LinksByIdError,
      },
      options,
    );
  }

  /**
   * List links
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns Links
   *
   * @throws {@link Links.GetV1LinksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Links(
    request: Links.GetV1LinksRequest,
    options?: RequestOptions,
  ): ApiPromise<LinkList, Links.GetV1LinksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/links"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: linkListInternalSchema },
        errorFactory: Links.GetV1LinksError,
      },
      options,
    );
  }

  /**
   * Retrieve a link
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The link
   *
   * @throws {@link Links.GetV1LinksByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1LinksById(
    request: Links.GetV1LinksByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Link, Links.GetV1LinksByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/links/{id}"),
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
        success: { kind: "json", schema: linkInternalSchema },
        errorFactory: Links.GetV1LinksByIdError,
      },
      options,
    );
  }

  /**
   * Create a link
   *
   * @remarks
   * A destination plus a tracking value. The value defaults to the partner's handle; a custom value
   * must be unique in the program.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The new link
   *
   * @throws {@link Links.PostV1LinksError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Links(
    request: Links.PostV1LinksRequest,
    options?: RequestOptions,
  ): ApiPromise<Link, Links.PostV1LinksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/links"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: linkCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: linkInternalSchema },
        errorFactory: Links.PostV1LinksError,
      },
      options,
    );
  }

  /**
   * Update a link
   *
   * @remarks
   * Changing the destination never rewrites the tracking value: published links keep working.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The updated link
   *
   * @throws {@link Links.PostV1LinksByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1LinksById(
    request: Links.PostV1LinksByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Link, Links.PostV1LinksByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/links/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: linkUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: linkInternalSchema },
        errorFactory: Links.PostV1LinksByIdError,
      },
      options,
    );
  }
}

export namespace Links {
  export type DeleteV1LinksByIdRequest = {
    /** Prefixed id (`lnk_…`) */
    id: string;
  };

  export const deleteV1LinksByIdRequestSchema: Schema<DeleteV1LinksByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1LinksByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?lnk_")),
    }),
  );

  export class DeleteV1LinksByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1LinksByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1LinksRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
    partnerId?: string;
  };

  export class GetV1LinksError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1LinksError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1LinksByIdRequest = {
    /** Prefixed id (`lnk_…`) */
    id: string;
    /** Relations to embed: partner */
    expand?: Expand;
    /** Extras to include: stats */
    include?: Include;
  };

  export const getV1LinksByIdRequestSchema: Schema<GetV1LinksByIdRequest> = s.lazySchema(() =>
    s.object<GetV1LinksByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?lnk_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1LinksByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1LinksByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1LinksRequest = {
    body: LinkCreate;
  };

  export class PostV1LinksError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1LinksError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1LinksByIdRequest = {
    /** Prefixed id (`lnk_…`) */
    id: string;
    body: LinkUpdate;
  };

  export const postV1LinksByIdRequestSchema: Schema<PostV1LinksByIdRequest> = s.lazySchema(() =>
    s.object<PostV1LinksByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?lnk_")),
      body: linkUpdateSchema,
    }),
  );

  export class PostV1LinksByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1LinksByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
