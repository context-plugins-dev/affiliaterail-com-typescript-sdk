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
import { magicLinkInternalSchema, type MagicLink } from "../models/magic-link.js";
import { partnerCreateInternalSchema, type PartnerCreate } from "../models/partner-create.js";
import { partnerListInternalSchema, type PartnerList } from "../models/partner-list.js";
import {
  partnerUpdateInternalSchema,
  partnerUpdateSchema,
  type PartnerUpdate,
} from "../models/partner-update.js";
import { partnerInternalSchema, type Partner } from "../models/partner.js";
import {
  status1AffiliaterailComPartnersApiSchema,
  type Status1AffiliaterailComPartnersApi,
} from "../models/status1-affiliaterail-com-partners-api.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import {
  v1PartnersSsoRequestInternalSchema,
  v1PartnersSsoRequestSchema,
  type V1PartnersSsoRequest,
} from "../models/v1-partners-sso-request.js";
import {
  v1Partners409Error1InternalSchema,
  type V1Partners409Error1,
} from "../models/v1-partners409-error1.js";
import type { Servers } from "../servers.js";

export class Partners {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a partner
   *
   * @remarks
   * Removes the partner and everything attributed to them: links, referrals, customers,
   * commissions, payouts. Not reversible.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns Deleted
   *
   * @throws {@link Partners.DeleteV1PartnersByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteV1PartnersById(
    request: Partners.DeleteV1PartnersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Deleted, Partners.DeleteV1PartnersByIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/partners/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletedInternalSchema },
        errorFactory: Partners.DeleteV1PartnersByIdError,
      },
      options,
    );
  }

  /**
   * List partners
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns Partners
   *
   * @throws {@link Partners.GetV1PartnersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Partners(
    request: Partners.GetV1PartnersRequest,
    options?: RequestOptions,
  ): ApiPromise<PartnerList, Partners.GetV1PartnersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/partners"),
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
            schema: s.optional(s.lazy(() => status1AffiliaterailComPartnersApiSchema)),
          },
          { name: "group_id", value: request.groupId, schema: s.optional(s.string()) },
          { name: "email", value: request.email, schema: s.optional(s.string()) },
          { name: "handle", value: request.handle, schema: s.optional(s.string()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: partnerListInternalSchema },
        errorFactory: Partners.GetV1PartnersError,
      },
      options,
    );
  }

  /**
   * Retrieve a partner
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The partner
   *
   * @throws {@link Partners.GetV1PartnersByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1PartnersById(
    request: Partners.GetV1PartnersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Partner, Partners.GetV1PartnersByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/partners/{id}"),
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
        success: { kind: "json", schema: partnerInternalSchema },
        errorFactory: Partners.GetV1PartnersByIdError,
      },
      options,
    );
  }

  /**
   * Create a partner
   *
   * @remarks
   * Adds a partner directly (`status: active`) or into the review queue (`status: pending`). The
   * handle is derived from the email when omitted. A duplicate answers 409 WITH the existing
   * partner under `existing`, so you can connect it to your system without a second lookup.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The new partner
   *
   * @throws {@link Partners.PostV1PartnersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1Partners(
    request: Partners.PostV1PartnersRequest,
    options?: RequestOptions,
  ): ApiPromise<Partner, Partners.PostV1PartnersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/partners"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: partnerCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: partnerInternalSchema },
        errorFactory: Partners.PostV1PartnersError,
      },
      options,
    );
  }

  /**
   * Update a partner
   *
   * @remarks
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The updated partner
   *
   * @throws {@link Partners.PostV1PartnersByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1PartnersById(
    request: Partners.PostV1PartnersByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Partner, Partners.PostV1PartnersByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/partners/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: partnerUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: partnerInternalSchema },
        errorFactory: Partners.PostV1PartnersByIdError,
      },
      options,
    );
  }

  /**
   * Mint a sign-in link
   *
   * @remarks
   * A single-use magic link that signs the partner straight into their portal. Fifteen-minute life.
   * Drop it into your own emails or app. Needs the umbrella `write` scope: a sign-in link is a
   * session on the partner's portal, not a partner record, so no narrower scope hands one out.
   *
   * **Scope:** `write`
   *
   * @returns The link
   *
   * @throws {@link Partners.PostV1PartnersByIdSsoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1PartnersByIdSso(
    request: Partners.PostV1PartnersByIdSsoRequest,
    options?: RequestOptions,
  ): ApiPromise<MagicLink, Partners.PostV1PartnersByIdSsoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/partners/{id}/sso"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v1PartnersSsoRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: magicLinkInternalSchema },
        errorFactory: Partners.PostV1PartnersByIdSsoError,
      },
      options,
    );
  }
}

export namespace Partners {
  export type DeleteV1PartnersByIdRequest = {
    /** Prefixed id (`part_…`) */
    id: string;
  };

  export const deleteV1PartnersByIdRequestSchema: Schema<DeleteV1PartnersByIdRequest> = s.lazySchema(() =>
    s.object<DeleteV1PartnersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?part_")),
    }),
  );

  export class DeleteV1PartnersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteV1PartnersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1PartnersRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: group */
    expand?: Expand;
    /** Extras to include: stats, tags */
    include?: Include;
    status?: Status1AffiliaterailComPartnersApi;
    groupId?: string;
    email?: string;
    handle?: string;
    search?: string;
  };

  export class GetV1PartnersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PartnersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1PartnersByIdRequest = {
    /** Prefixed id (`part_…`) */
    id: string;
    /** Relations to embed: group */
    expand?: Expand;
    /** Extras to include: stats, tags */
    include?: Include;
  };

  export const getV1PartnersByIdRequestSchema: Schema<GetV1PartnersByIdRequest> = s.lazySchema(() =>
    s.object<GetV1PartnersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?part_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1PartnersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1PartnersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1PartnersRequest = {
    body: PartnerCreate;
  };

  export class PostV1PartnersError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"v1Partners409Error1", V1Partners409Error1>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1PartnersError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      {
        on: 409,
        kind: "v1Partners409Error1",
        decode: { kind: "json", schema: v1Partners409Error1InternalSchema },
      },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1PartnersByIdRequest = {
    /** Prefixed id (`part_…`) */
    id: string;
    body: PartnerUpdate;
  };

  export const postV1PartnersByIdRequestSchema: Schema<PostV1PartnersByIdRequest> = s.lazySchema(() =>
    s.object<PostV1PartnersByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?part_")),
      body: partnerUpdateSchema,
    }),
  );

  export class PostV1PartnersByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1PartnersByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1PartnersByIdSsoRequest = {
    /** Prefixed id (`part_…`) */
    id: string;
    body?: V1PartnersSsoRequest;
  };

  export const postV1PartnersByIdSsoRequestSchema: Schema<PostV1PartnersByIdSsoRequest> = s.lazySchema(() =>
    s.object<PostV1PartnersByIdSsoRequest>({
      id: s.string().check(s.pattern("^(sample_)?part_")),
      body: s.optional(s.lazy(() => v1PartnersSsoRequestSchema)),
    }),
  );

  export class PostV1PartnersByIdSsoError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Declared<"error501", Record<string, unknown>>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1PartnersByIdSsoError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
      { on: 501, kind: "error501", decode: { kind: "json", schema: s.record(s.string(), s.unknown()) } },
    ];
  }
}
