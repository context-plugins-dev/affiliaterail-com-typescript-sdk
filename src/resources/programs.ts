import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { programListInternalSchema, type ProgramList } from "../models/program-list.js";
import {
  programUpdateInternalSchema,
  programUpdateSchema,
  type ProgramUpdate,
} from "../models/program-update.js";
import { programInternalSchema, type Program } from "../models/program.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import {
  includeGetV1ProgramsByIdSchema,
  type IncludeGetV1ProgramsById,
} from "../models/unions/include-get-v1-programs-by-id.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Programs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List programs
   *
   * @remarks
   * Every program in your organization. The one list that does not take `program_id`.
   *
   * **Scope:** `read`
   *
   * @returns Programs
   *
   * @throws {@link Programs.GetV1ProgramsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Programs(
    request: Programs.GetV1ProgramsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ProgramList, Programs.GetV1ProgramsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/programs"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: programListInternalSchema },
        errorFactory: Programs.GetV1ProgramsError,
      },
      options,
    );
  }

  /**
   * Retrieve a program
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The program
   *
   * @throws {@link Programs.GetV1ProgramsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1ProgramsById(
    request: Programs.GetV1ProgramsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Program, Programs.GetV1ProgramsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/programs/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          {
            name: "include[]",
            value: request.include,
            schema: s.optional(s.lazy(() => includeGetV1ProgramsByIdSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: programInternalSchema },
        errorFactory: Programs.GetV1ProgramsByIdError,
      },
      options,
    );
  }

  /**
   * Update a program
   *
   * @remarks
   * Settings a merchant can change from the API. Portal branding and processor connections stay in
   * the app.
   *
   * **Scope:** `write`
   *
   * @returns The updated program
   *
   * @throws {@link Programs.PostV1ProgramsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1ProgramsById(
    request: Programs.PostV1ProgramsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Program, Programs.PostV1ProgramsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/programs/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: programUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: programInternalSchema },
        errorFactory: Programs.PostV1ProgramsByIdError,
      },
      options,
    );
  }
}

export namespace Programs {
  export type GetV1ProgramsRequest = {
    limit?: string;
    startingAfter?: string;
    endingBefore?: string;
    include?: Include;
  };

  export class GetV1ProgramsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ProgramsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1ProgramsByIdRequest = {
    /** Prefixed id (`prg_…`) */
    id: string;
    /** No relations on this resource */
    expand?: Expand;
    /** Extras to include: stats */
    include?: IncludeGetV1ProgramsById;
  };

  export const getV1ProgramsByIdRequestSchema: Schema<GetV1ProgramsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1ProgramsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?prg_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeGetV1ProgramsByIdSchema)),
    }),
  );

  export class GetV1ProgramsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ProgramsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1ProgramsByIdRequest = {
    /** Prefixed id (`prg_…`) */
    id: string;
    body: ProgramUpdate;
  };

  export const postV1ProgramsByIdRequestSchema: Schema<PostV1ProgramsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1ProgramsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?prg_")),
      body: programUpdateSchema,
    }),
  );

  export class PostV1ProgramsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1ProgramsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
