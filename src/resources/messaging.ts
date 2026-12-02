import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { campaignListInternalSchema, type CampaignList } from "../models/campaign-list.js";
import { campaignSendSchema, type CampaignSend } from "../models/campaign-send.js";
import { campaignInternalSchema, type Campaign } from "../models/campaign.js";
import { errorSchema, type Error } from "../models/error.js";
import { sequenceActionSchema, type SequenceAction } from "../models/sequence-action.js";
import { sequenceListInternalSchema, type SequenceList } from "../models/sequence-list.js";
import { sequenceResumeSchema, type SequenceResume } from "../models/sequence-resume.js";
import { sequenceInternalSchema, type Sequence } from "../models/sequence.js";
import type { Servers } from "../servers.js";

export class Messaging {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List campaigns
   *
   * @remarks
   * Newest first, with delivery stats. Drafts are composed in the dashboard.
   *
   * **Scope:** `read`
   *
   * @returns Campaigns
   *
   * @throws {@link Messaging.GetV1CampaignsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Campaigns(
    request: Messaging.GetV1CampaignsRequest,
    options?: RequestOptions,
  ): ApiPromise<CampaignList, Messaging.GetV1CampaignsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/campaigns"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [{ name: "program_id", value: request.programId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignListInternalSchema },
        errorFactory: Messaging.GetV1CampaignsError,
      },
      options,
    );
  }

  /**
   * Retrieve a campaign
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The campaign
   *
   * @throws {@link Messaging.GetV1CampaignsByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1CampaignsById(
    request: Messaging.GetV1CampaignsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Messaging.GetV1CampaignsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/campaigns/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "program_id", value: request.programId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Messaging.GetV1CampaignsByIdError,
      },
      options,
    );
  }

  /**
   * List sequences
   *
   * @remarks
   * Every sequence with its trigger, step count and enrolment counts.
   *
   * **Scope:** `read`
   *
   * @returns Sequences
   *
   * @throws {@link Messaging.GetV1SequencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Sequences(
    request: Messaging.GetV1SequencesRequest,
    options?: RequestOptions,
  ): ApiPromise<SequenceList, Messaging.GetV1SequencesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/sequences"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [{ name: "program_id", value: request.programId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: sequenceListInternalSchema },
        errorFactory: Messaging.GetV1SequencesError,
      },
      options,
    );
  }

  /**
   * Send a campaign
   *
   * @remarks
   * Sends a draft or paused campaign now, to the audience saved on it: the audience is queued
   * atomically and the sender runs exactly as the dashboard's Send button. Refused when nobody
   * matches the audience or the campaign is not sendable from its current state.
   *
   * **Scope:** `write`
   *
   * @returns The campaign, now sending
   *
   * @throws {@link Messaging.PostV1CampaignsByIdSendError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1CampaignsByIdSend(
    request: Messaging.PostV1CampaignsByIdSendRequest,
    options?: RequestOptions,
  ): ApiPromise<Campaign, Messaging.PostV1CampaignsByIdSendError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/campaigns/{id}/send"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: campaignSendSchema },
      },
      {
        success: { kind: "json", schema: campaignInternalSchema },
        errorFactory: Messaging.PostV1CampaignsByIdSendError,
      },
      options,
    );
  }

  /**
   * Pause a sequence
   *
   * @remarks
   * Nobody is dropped: a paused sequence advances nobody, and resuming carries each partner on from
   * the step they were on.
   *
   * **Scope:** `write`
   *
   * @returns The paused sequence
   *
   * @throws {@link Messaging.PostV1SequencesByIdPauseError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1SequencesByIdPause(
    request: Messaging.PostV1SequencesByIdPauseRequest,
    options?: RequestOptions,
  ): ApiPromise<Sequence, Messaging.PostV1SequencesByIdPauseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sequences/{id}/pause"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: sequenceActionSchema },
      },
      {
        success: { kind: "json", schema: sequenceInternalSchema },
        errorFactory: Messaging.PostV1SequencesByIdPauseError,
      },
      options,
    );
  }

  /**
   * Resume a sequence
   *
   * @remarks
   * Turns a paused sequence back on. Each enrolled partner carries on from the step they were on.
   *
   * **Scope:** `write`
   *
   * @returns The active sequence
   *
   * @throws {@link Messaging.PostV1SequencesByIdResumeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1SequencesByIdResume(
    request: Messaging.PostV1SequencesByIdResumeRequest,
    options?: RequestOptions,
  ): ApiPromise<Sequence, Messaging.PostV1SequencesByIdResumeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/sequences/{id}/resume"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: sequenceResumeSchema },
      },
      {
        success: { kind: "json", schema: sequenceInternalSchema },
        errorFactory: Messaging.PostV1SequencesByIdResumeError,
      },
      options,
    );
  }
}

export namespace Messaging {
  export type GetV1CampaignsRequest = {
    programId: string;
  };

  export class GetV1CampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CampaignsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1CampaignsByIdRequest = {
    id: string;
    programId: string;
  };

  export const getV1CampaignsByIdRequestSchema: Schema<GetV1CampaignsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1CampaignsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?camp_")),
      programId: s.string(),
    }),
  );

  export class GetV1CampaignsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1CampaignsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1SequencesRequest = {
    programId: string;
  };

  export class GetV1SequencesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1SequencesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1CampaignsByIdSendRequest = {
    id: string;
    body: CampaignSend;
  };

  export const postV1CampaignsByIdSendRequestSchema: Schema<PostV1CampaignsByIdSendRequest> = s.lazySchema(
    () =>
      s.object<PostV1CampaignsByIdSendRequest>({
        id: s.string().check(s.pattern("^(sample_)?camp_")),
        body: campaignSendSchema,
      }),
  );

  export class PostV1CampaignsByIdSendError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1CampaignsByIdSendError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1SequencesByIdPauseRequest = {
    id: string;
    body: SequenceAction;
  };

  export const postV1SequencesByIdPauseRequestSchema: Schema<PostV1SequencesByIdPauseRequest> = s.lazySchema(
    () =>
      s.object<PostV1SequencesByIdPauseRequest>({
        id: s.string().check(s.pattern("^(sample_)?seq_")),
        body: sequenceActionSchema,
      }),
  );

  export class PostV1SequencesByIdPauseError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1SequencesByIdPauseError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1SequencesByIdResumeRequest = {
    id: string;
    body: SequenceResume;
  };

  export const postV1SequencesByIdResumeRequestSchema: Schema<PostV1SequencesByIdResumeRequest> =
    s.lazySchema(() =>
      s.object<PostV1SequencesByIdResumeRequest>({
        id: s.string().check(s.pattern("^(sample_)?seq_")),
        body: sequenceResumeSchema,
      }),
    );

  export class PostV1SequencesByIdResumeError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1SequencesByIdResumeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
