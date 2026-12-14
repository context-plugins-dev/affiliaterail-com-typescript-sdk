import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "../models/channel.js";
import { filterSchema, type Filter } from "../models/filter.js";
import { finderActivityPageSchema, type FinderActivityPage } from "../models/finder-activity-page.js";
import { finderAskCreateInternalSchema, type FinderAskCreate } from "../models/finder-ask-create.js";
import { finderAskInternalSchema, type FinderAsk } from "../models/finder-ask.js";
import { finderBrandDetailInternalSchema, type FinderBrandDetail } from "../models/finder-brand-detail.js";
import { finderBrandPageInternalSchema, type FinderBrandPage } from "../models/finder-brand-page.js";
import {
  finderBrandUpdateInternalSchema,
  finderBrandUpdateSchema,
  type FinderBrandUpdate,
} from "../models/finder-brand-update.js";
import { finderBrandInternalSchema, type FinderBrand } from "../models/finder-brand.js";
import {
  finderCampaignCreateInternalSchema,
  type FinderCampaignCreate,
} from "../models/finder-campaign-create.js";
import {
  finderCampaignDetailInternalSchema,
  type FinderCampaignDetail,
} from "../models/finder-campaign-detail.js";
import { finderCampaignPageInternalSchema, type FinderCampaignPage } from "../models/finder-campaign-page.js";
import {
  finderCloneProfileCreateInternalSchema,
  type FinderCloneProfileCreate,
} from "../models/finder-clone-profile-create.js";
import { finderCloneProfileInternalSchema, type FinderCloneProfile } from "../models/finder-clone-profile.js";
import {
  finderCloneSearchCreateInternalSchema,
  type FinderCloneSearchCreate,
} from "../models/finder-clone-search-create.js";
import {
  finderCreditEntryPageInternalSchema,
  type FinderCreditEntryPage,
} from "../models/finder-credit-entry-page.js";
import { finderCreditsSchema, type FinderCredits } from "../models/finder-credits.js";
import { finderDealCreateInternalSchema, type FinderDealCreate } from "../models/finder-deal-create.js";
import { finderDealDetailInternalSchema, type FinderDealDetail } from "../models/finder-deal-detail.js";
import { finderDealPageInternalSchema, type FinderDealPage } from "../models/finder-deal-page.js";
import {
  finderDealUpdateInternalSchema,
  finderDealUpdateSchema,
  type FinderDealUpdate,
} from "../models/finder-deal-update.js";
import { finderErrorInternalSchema, type FinderError } from "../models/finder-error.js";
import {
  finderExclusionCreateInternalSchema,
  type FinderExclusionCreate,
} from "../models/finder-exclusion-create.js";
import {
  finderExclusionPageInternalSchema,
  type FinderExclusionPage,
} from "../models/finder-exclusion-page.js";
import {
  finderExclusionResultSchema,
  type FinderExclusionResult,
} from "../models/finder-exclusion-result.js";
import { finderHideResultInternalSchema, type FinderHideResult } from "../models/finder-hide-result.js";
import { finderLanePageInternalSchema, type FinderLanePage } from "../models/finder-lane-page.js";
import {
  finderLanePlacementInternalSchema,
  finderLanePlacementSchema,
  type FinderLanePlacement,
} from "../models/finder-lane-placement.js";
import { finderLaneResultInternalSchema, type FinderLaneResult } from "../models/finder-lane-result.js";
import { finderListCreateInternalSchema, type FinderListCreate } from "../models/finder-list-create.js";
import {
  finderListMembersResultInternalSchema,
  type FinderListMembersResult,
} from "../models/finder-list-members-result.js";
import {
  finderListMembersInternalSchema,
  finderListMembersSchema,
  type FinderListMembers,
} from "../models/finder-list-members.js";
import { finderListPageInternalSchema, type FinderListPage } from "../models/finder-list-page.js";
import { finderListInternalSchema, type FinderList } from "../models/finder-list.js";
import {
  finderNoteCreateInternalSchema,
  finderNoteCreateSchema,
  type FinderNoteCreate,
} from "../models/finder-note-create.js";
import { finderNotePageInternalSchema, type FinderNotePage } from "../models/finder-note-page.js";
import { finderNoteInternalSchema, type FinderNote } from "../models/finder-note.js";
import {
  finderNotificationPageInternalSchema,
  type FinderNotificationPage,
} from "../models/finder-notification-page.js";
import { finderPipelineInternalSchema, type FinderPipeline } from "../models/finder-pipeline.js";
import {
  finderProspectDetailInternalSchema,
  type FinderProspectDetail,
} from "../models/finder-prospect-detail.js";
import { finderProspectHideInternalSchema, type FinderProspectHide } from "../models/finder-prospect-hide.js";
import { finderProspectPageInternalSchema, type FinderProspectPage } from "../models/finder-prospect-page.js";
import {
  finderProspectRestoreInternalSchema,
  type FinderProspectRestore,
} from "../models/finder-prospect-restore.js";
import { finderProspectSaveInternalSchema, type FinderProspectSave } from "../models/finder-prospect-save.js";
import {
  finderProspectUpdateInternalSchema,
  finderProspectUpdateSchema,
  type FinderProspectUpdate,
} from "../models/finder-prospect-update.js";
import { finderRequestPageSchema, type FinderRequestPage } from "../models/finder-request-page.js";
import {
  finderRestoreResultInternalSchema,
  type FinderRestoreResult,
} from "../models/finder-restore-result.js";
import { finderRevealResultInternalSchema, type FinderRevealResult } from "../models/finder-reveal-result.js";
import { finderSaveResultInternalSchema, type FinderSaveResult } from "../models/finder-save-result.js";
import {
  finderSavedProspectPageInternalSchema,
  type FinderSavedProspectPage,
} from "../models/finder-saved-prospect-page.js";
import { finderSearchCreateInternalSchema, type FinderSearchCreate } from "../models/finder-search-create.js";
import { finderSearchPageInternalSchema, type FinderSearchPage } from "../models/finder-search-page.js";
import { finderSearchInternalSchema, type FinderSearch } from "../models/finder-search.js";
import { finderSegmentPageInternalSchema, type FinderSegmentPage } from "../models/finder-segment-page.js";
import { finderSettingsInternalSchema, type FinderSettings } from "../models/finder-settings.js";
import {
  finderStageChangeInternalSchema,
  finderStageChangeSchema,
  type FinderStageChange,
} from "../models/finder-stage-change.js";
import { finderStageResultInternalSchema, type FinderStageResult } from "../models/finder-stage-result.js";
import { finderTeamMemberPageSchema, type FinderTeamMemberPage } from "../models/finder-team-member-page.js";
import { finderThreadDetailInternalSchema, type FinderThreadDetail } from "../models/finder-thread-detail.js";
import { finderThreadPageInternalSchema, type FinderThreadPage } from "../models/finder-thread-page.js";
import { fitSchema, type Fit } from "../models/fit.js";
import { hasEmailSchema, type HasEmail } from "../models/has-email.js";
import { kindSearchSchema, type KindSearch } from "../models/kind-search.js";
import { sortSchema, type Sort } from "../models/sort.js";
import {
  stageGetV1FinderLanesSchema,
  type StageGetV1FinderLanes,
} from "../models/stage-get-v1-finder-lanes.js";
import { stageSchema, type Stage } from "../models/stage.js";
import { viewGetV1FinderSavedSchema, type ViewGetV1FinderSaved } from "../models/view-get-v1-finder-saved.js";
import {
  viewGetV1FinderThreadsSchema,
  type ViewGetV1FinderThreads,
} from "../models/view-get-v1-finder-threads.js";
import { viewSchema, type View } from "../models/view.js";
import type { Servers } from "../servers.js";

export class RecruitAffiliatesAi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List activity
   *
   * @remarks
   * What your team and the product did on a brand, newest first: stage moves, notes, owners,
   * replies, invites and more. Filter by `verb`, `actor`, `prospect_id` and `since`. A test key
   * sees only lines about sample prospects.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Activity
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderActivityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderActivity(
    request: RecruitAffiliatesAi.GetV1FinderActivityRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderActivityPage, RecruitAffiliatesAi.GetV1FinderActivityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/activity"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "verb", value: request.verb, schema: s.optional(s.string()) },
          { name: "actor", value: request.actor, schema: s.optional(s.string()) },
          { name: "prospect_id", value: request.prospectId, schema: s.optional(s.string()) },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderActivityPageSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderActivityError,
      },
      options,
    );
  }

  /**
   * List brands
   *
   * @remarks
   * Every brand of the organization, oldest first. The oldest is the default wherever a `brand_id`
   * is left out.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Brands
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderBrandsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderBrands(
    request: RecruitAffiliatesAi.GetV1FinderBrandsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderBrandPage, RecruitAffiliatesAi.GetV1FinderBrandsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/brands"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderBrandPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderBrandsError,
      },
      options,
    );
  }

  /**
   * Retrieve a brand
   *
   * @remarks
   * The brand's profile and its scans: the latest, the one running now if any, and when the next
   * weekly scan is due.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The brand
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderBrandsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderBrandsById(
    request: RecruitAffiliatesAi.GetV1FinderBrandsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderBrandDetail, RecruitAffiliatesAi.GetV1FinderBrandsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/brands/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderBrandDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderBrandsByIdError,
      },
      options,
    );
  }

  /**
   * List campaigns
   *
   * @remarks
   * The brand's campaigns, newest first.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Campaigns
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderCampaignsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderCampaigns(
    request: RecruitAffiliatesAi.GetV1FinderCampaignsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignPage, RecruitAffiliatesAi.GetV1FinderCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/campaigns"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCampaignPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderCampaignsError,
      },
      options,
    );
  }

  /**
   * Retrieve a campaign
   *
   * @remarks
   * One campaign with its numbers: members, enrolled, sent, replied, bounced and unsubscribed.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The campaign
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderCampaignsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderCampaignsById(
    request: RecruitAffiliatesAi.GetV1FinderCampaignsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.GetV1FinderCampaignsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/campaigns/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCampaignDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderCampaignsByIdError,
      },
      options,
    );
  }

  /**
   * Retrieve credit balances
   *
   * @remarks
   * Email and search credits: this period's allowance, what's spent (net of refunds), what's left
   * and when it resets.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Balances
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderCreditsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderCredits(
    options?: RequestOptions,
  ): ApiPromise<FinderCredits, RecruitAffiliatesAi.GetV1FinderCreditsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/credits"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCreditsSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderCreditsError,
      },
      options,
    );
  }

  /**
   * List credit ledger entries
   *
   * @remarks
   * Every credit spent, refunded or granted, newest first. A refund names the spend it gives back
   * in `refund_of`.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Ledger entries
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderCreditsLedgerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderCreditsLedger(
    request: RecruitAffiliatesAi.GetV1FinderCreditsLedgerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderCreditEntryPage, RecruitAffiliatesAi.GetV1FinderCreditsLedgerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/credits/ledger"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "kind", value: request.kind, schema: s.optional(s.lazy(() => kindSearchSchema)) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCreditEntryPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderCreditsLedgerError,
      },
      options,
    );
  }

  /**
   * List deals
   *
   * @remarks
   * Saved prospects with a deal, best fit first: the Deals view.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Deals
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderDealsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderDeals(
    request: RecruitAffiliatesAi.GetV1FinderDealsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderDealPage, RecruitAffiliatesAi.GetV1FinderDealsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/deals"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderDealPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderDealsError,
      },
      options,
    );
  }

  /**
   * Retrieve a deal
   *
   * @remarks
   * One deal with every version of its terms, oldest first.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The deal
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderDealsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderDealsById(
    request: RecruitAffiliatesAi.GetV1FinderDealsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.GetV1FinderDealsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/deals/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderDealDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderDealsByIdError,
      },
      options,
    );
  }

  /**
   * List exclusions
   *
   * @remarks
   * Affiliates the brand already works with, so Discover never offers them. Email addresses marked
   * do not contact are left out of this list.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Exclusions
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderExclusionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderExclusions(
    request: RecruitAffiliatesAi.GetV1FinderExclusionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderExclusionPage, RecruitAffiliatesAi.GetV1FinderExclusionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/exclusions"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderExclusionPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderExclusionsError,
      },
      options,
    );
  }

  /**
   * List lanes
   *
   * @remarks
   * The brand's lanes, by stage and then position. A **lane** is a column your team adds inside a
   * stage, like "Sent the sample" inside Interested. A card's `stage` is always one of the nine
   * stages, and `lane_id` says where it sits inside it.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Lanes
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderLanesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderLanes(
    request: RecruitAffiliatesAi.GetV1FinderLanesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderLanePage, RecruitAffiliatesAi.GetV1FinderLanesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/lanes"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          {
            name: "stage",
            value: request.stage,
            schema: s.optional(s.lazy(() => stageGetV1FinderLanesSchema)),
          },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderLanePageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderLanesError,
      },
      options,
    );
  }

  /**
   * List lists
   *
   * @remarks
   * The brand's lists, oldest first, each with how many saved prospects are on it.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Lists
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderListsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderLists(
    request: RecruitAffiliatesAi.GetV1FinderListsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderListPage, RecruitAffiliatesAi.GetV1FinderListsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/lists"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderListPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderListsError,
      },
      options,
    );
  }

  /**
   * List notifications
   *
   * @remarks
   * A teammate's notification timeline, newest first, up to 100. A key belongs to the organization,
   * not a person, so this reads the account owner's unless `user_id` names another teammate.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Notifications
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderNotificationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderNotifications(
    request: RecruitAffiliatesAi.GetV1FinderNotificationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderNotificationPage, RecruitAffiliatesAi.GetV1FinderNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/notifications"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "user_id", value: request.userId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderNotificationPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderNotificationsError,
      },
      options,
    );
  }

  /**
   * Retrieve the pipeline
   *
   * @remarks
   * The brand's saved prospects by stage, up to 100 cards a stage, with the board's five numbers.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The board
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderPipelineError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderPipeline(
    request: RecruitAffiliatesAi.GetV1FinderPipelineRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderPipeline, RecruitAffiliatesAi.GetV1FinderPipelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/pipeline"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "channel", value: request.channel, schema: s.optional(s.lazy(() => channelSchema)) },
          { name: "country", value: request.country, schema: s.optional(s.string()) },
          { name: "assignee", value: request.assignee, schema: s.optional(s.string()) },
          { name: "list_id", value: request.listId, schema: s.optional(s.string()) },
          { name: "tag", value: request.tag, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderPipelineInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderPipelineError,
      },
      options,
    );
  }

  /**
   * List prospects
   *
   * @remarks
   * The brand's prospects in one view (`discover` by default), with the app's filters and sorts.
   * `total_count` counts the rows matching the filters. With the one list on, `discover` holds
   * every row the scans kept, best fit first, and `possible` is always empty.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Prospects
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderProspectsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderProspects(
    request: RecruitAffiliatesAi.GetV1FinderProspectsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderProspectPage, RecruitAffiliatesAi.GetV1FinderProspectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/prospects"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "view", value: request.view, schema: s.optional(s.lazy(() => viewSchema)) },
          { name: "channel", value: request.channel, schema: s.optional(s.lazy(() => channelSchema)) },
          { name: "fit", value: request.fit, schema: s.optional(s.lazy(() => fitSchema)) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "country", value: request.country, schema: s.optional(s.string()) },
          { name: "language", value: request.language, schema: s.optional(s.string()) },
          { name: "competitor", value: request.competitor, schema: s.optional(s.string()) },
          { name: "stage", value: request.stage, schema: s.optional(s.lazy(() => stageSchema)) },
          { name: "has_email", value: request.hasEmail, schema: s.optional(s.lazy(() => hasEmailSchema)) },
          { name: "assignee", value: request.assignee, schema: s.optional(s.string()) },
          { name: "list_id", value: request.listId, schema: s.optional(s.string()) },
          { name: "sort", value: request.sort, schema: s.optional(s.lazy(() => sortSchema)) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderProspectPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderProspectsError,
      },
      options,
    );
  }

  /**
   * Retrieve a prospect
   *
   * @remarks
   * One prospect with the lists it is on.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The prospect
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderProspectsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderProspectsById(
    request: RecruitAffiliatesAi.GetV1FinderProspectsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderProspectDetail, RecruitAffiliatesAi.GetV1FinderProspectsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderProspectDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderProspectsByIdError,
      },
      options,
    );
  }

  /**
   * List a prospect's activity
   *
   * @remarks
   * One prospect's timeline, newest first. Filter by `verb` and `since`.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Activity
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderProspectsByIdActivity(
    request: RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderActivityPage, RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}/activity"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "verb", value: request.verb, schema: s.optional(s.string()) },
          { name: "since", value: request.since, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderActivityPageSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderProspectsByIdActivityError,
      },
      options,
    );
  }

  /**
   * List a prospect's notes
   *
   * @remarks
   * The team's notes on one prospect, newest first. A mention of a teammate reads as \@Name.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Notes
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderProspectsByIdNotes(
    request: RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderNotePage, RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}/notes"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderNotePageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderProspectsByIdNotesError,
      },
      options,
    );
  }

  /**
   * List this key's requests
   *
   * @remarks
   * The last 100 requests this key made to the Recruit Affiliates API, newest first: request id,
   * method, path, status, error code, duration and time. No bodies or query strings are kept.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Requests
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderRequestsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderRequests(
    request: RecruitAffiliatesAi.GetV1FinderRequestsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderRequestPage, RecruitAffiliatesAi.GetV1FinderRequestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/requests"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderRequestPageSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderRequestsError,
      },
      options,
    );
  }

  /**
   * List saved prospects
   *
   * @remarks
   * Saved's three views: `saved` (default), `deals` (saved with a deal) and `hidden` (ruled out,
   * restorable).
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Saved prospects
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSavedError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSaved(
    request: RecruitAffiliatesAi.GetV1FinderSavedRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderSavedProspectPage, RecruitAffiliatesAi.GetV1FinderSavedError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/saved"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "view", value: request.view, schema: s.optional(s.lazy(() => viewGetV1FinderSavedSchema)) },
          { name: "channel", value: request.channel, schema: s.optional(s.lazy(() => channelSchema)) },
          { name: "fit", value: request.fit, schema: s.optional(s.lazy(() => fitSchema)) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "country", value: request.country, schema: s.optional(s.string()) },
          { name: "language", value: request.language, schema: s.optional(s.string()) },
          { name: "competitor", value: request.competitor, schema: s.optional(s.string()) },
          { name: "stage", value: request.stage, schema: s.optional(s.lazy(() => stageSchema)) },
          { name: "has_email", value: request.hasEmail, schema: s.optional(s.lazy(() => hasEmailSchema)) },
          { name: "assignee", value: request.assignee, schema: s.optional(s.string()) },
          { name: "list_id", value: request.listId, schema: s.optional(s.string()) },
          { name: "sort", value: request.sort, schema: s.optional(s.lazy(() => sortSchema)) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderSavedProspectPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSavedError,
      },
      options,
    );
  }

  /**
   * List searches
   *
   * @remarks
   * The brand's searches, newest first, up to 100, with how far each has got.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Searches
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSearchesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSearches(
    request: RecruitAffiliatesAi.GetV1FinderSearchesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderSearchPage, RecruitAffiliatesAi.GetV1FinderSearchesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/searches"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderSearchPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSearchesError,
      },
      options,
    );
  }

  /**
   * Retrieve a search
   *
   * @remarks
   * One search and its state: `queued`, `running`, `done`, `failed` (credit refunded) or
   * `stopped_at_ceiling`.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The search
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSearchesByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSearchesById(
    request: RecruitAffiliatesAi.GetV1FinderSearchesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderSearch, RecruitAffiliatesAi.GetV1FinderSearchesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/searches/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderSearchInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSearchesByIdError,
      },
      options,
    );
  }

  /**
   * List segments
   *
   * @remarks
   * The brand's smart segments. A **segment** is a saved filter over your saved prospects, so who
   * is in it changes as they do. `count` and `with_email` are worked out when you ask.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Segments
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSegmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSegments(
    request: RecruitAffiliatesAi.GetV1FinderSegmentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderSegmentPage, RecruitAffiliatesAi.GetV1FinderSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/segments"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "brand_id", value: request.brandId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderSegmentPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSegmentsError,
      },
      options,
    );
  }

  /**
   * List a segment's members
   *
   * @remarks
   * The saved prospects in a segment right now, in the same shape as `GET /prospects`. A segment
   * that reads `owner: me` means whoever made the key.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Prospects
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSegmentsByIdMembers(
    request: RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderProspectPage, RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/segments/{id}/members"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "sort", value: request.sort, schema: s.optional(s.lazy(() => sortSchema)) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderProspectPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSegmentsByIdMembersError,
      },
      options,
    );
  }

  /**
   * Retrieve settings
   *
   * @remarks
   * The plan, the team's seats and the connected inboxes.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Settings
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderSettings(
    options?: RequestOptions,
  ): ApiPromise<FinderSettings, RecruitAffiliatesAi.GetV1FinderSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/settings"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderSettingsInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderSettingsError,
      },
      options,
    );
  }

  /**
   * List your team
   *
   * @remarks
   * Everyone who has joined your team, owners first. Use `user_id` for a prospect's owner and a
   * note's author; webhook events name people by `id`. Email addresses are shown only when an owner
   * or an admin made the key.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Team members
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderTeamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderTeam(
    request: RecruitAffiliatesAi.GetV1FinderTeamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderTeamMemberPage, RecruitAffiliatesAi.GetV1FinderTeamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/team"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderTeamMemberPageSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderTeamError,
      },
      options,
    );
  }

  /**
   * List threads
   *
   * @remarks
   * Your Mailroom's threads: the ones that need a reply first, then newest first. A **thread** is
   * one email conversation with one person. Message bodies never come back over the API. A test key
   * gets an empty list.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns Threads
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderThreadsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderThreads(
    request: RecruitAffiliatesAi.GetV1FinderThreadsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FinderThreadPage, RecruitAffiliatesAi.GetV1FinderThreadsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/threads"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "view",
            value: request.view,
            schema: s.optional(s.lazy(() => viewGetV1FinderThreadsSchema)),
          },
          { name: "filter", value: request.filter, schema: s.optional(s.lazy(() => filterSchema)) },
          { name: "inbox_id", value: request.inboxId, schema: s.optional(s.string()) },
          { name: "owner_user_id", value: request.ownerUserId, schema: s.optional(s.string()) },
          { name: "stage", value: request.stage, schema: s.optional(s.lazy(() => stageSchema)) },
          { name: "campaign_id", value: request.campaignId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderThreadPageInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderThreadsError,
      },
      options,
    );
  }

  /**
   * Retrieve a thread
   *
   * @remarks
   * One thread and its messages, oldest first: who wrote, what kind of reply it was and when. No
   * message bodies: read those in the Mailroom.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The thread
   *
   * @throws {@link RecruitAffiliatesAi.GetV1FinderThreadsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1FinderThreadsById(
    request: RecruitAffiliatesAi.GetV1FinderThreadsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderThreadDetail, RecruitAffiliatesAi.GetV1FinderThreadsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/finder/threads/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderThreadDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.GetV1FinderThreadsByIdError,
      },
      options,
    );
  }

  /**
   * Ask in plain words
   *
   * @remarks
   * Turn a sentence such as "UK bloggers who write about baby sleep and already work with my
   * rivals" into the filters Discover has, and read the first matches. One model call on the cheap
   * writer model, then a read. Free: it spends no credit and starts no search. It is a POST because
   * the question is a body, not because it changes anything, so a read key may call it.
   *
   * `understood` is what the question set, and only that. `not_understood` is any part no filter
   * can hold. `matched` counts every prospect that fits, `prospects` is the first `limit` of them,
   * best fit first.
   *
   * When under 10 match and the question had a topic, `search_for_the_gap` names it: pass it to
   * `POST /searches` to look for more, which costs a search credit. Asking never does.
   *
   * Answers 404 `feature_off` while ask isn't switched on for the deployment, and 501
   * `ask_unavailable` when this deployment has no model key. A test key reads the sample prospects
   * only.
   *
   * **Scope:** `finder:read` (or `finder:write`)
   *
   * @returns The filters the question set and the first matches
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderAskError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderAsk(
    request: RecruitAffiliatesAi.PostV1FinderAskRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderAsk, RecruitAffiliatesAi.PostV1FinderAskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/ask"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderAskCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderAskInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderAskError,
      },
      options,
    );
  }

  /**
   * Update a brand
   *
   * @remarks
   * Each field sent replaces what is there; fields left out are unchanged. Summary, competitors and
   * keywords reach the next weekly scan. Targeting re-scores the brand's prospects before this
   * answers.
   *
   * **Scope:** `finder:write`
   *
   * @returns The updated brand
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderBrandsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderBrandsById(
    request: RecruitAffiliatesAi.PostV1FinderBrandsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderBrand, RecruitAffiliatesAi.PostV1FinderBrandsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/brands/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderBrandUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderBrandInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderBrandsByIdError,
      },
      options,
    );
  }

  /**
   * Create a draft campaign
   *
   * @remarks
   * A draft, with who's in checked straight away. Nothing sends: someone reviews and approves the
   * emails, then starts it, in the app.
   *
   * **Scope:** `finder:write`
   *
   * @returns The draft
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderCampaignsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderCampaigns(
    request: RecruitAffiliatesAi.PostV1FinderCampaignsRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/campaigns"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderCampaignCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderCampaignDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderCampaignsError,
      },
      options,
    );
  }

  /**
   * Pause a campaign
   *
   * @remarks
   * Only a running campaign pauses. Nothing more sends until it resumes; everything sent is kept.
   * Pausing a paused campaign changes nothing.
   *
   * **Scope:** `finder:write`
   *
   * @returns The campaign
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderCampaignsByIdPause(
    request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/campaigns/{id}/pause"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCampaignDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderCampaignsByIdPauseError,
      },
      options,
    );
  }

  /**
   * Resume a campaign
   *
   * @remarks
   * Only a paused campaign resumes, and only when every check it passed at launch still passes (a
   * 422 `preflight_failed` names the first that doesn't). The next emails go in the next sending
   * window. Resuming a running campaign changes nothing.
   *
   * **Scope:** `finder:write`
   *
   * @returns The campaign
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderCampaignsByIdResume(
    request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/campaigns/{id}/resume"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCampaignDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderCampaignsByIdResumeError,
      },
      options,
    );
  }

  /**
   * Stop a campaign
   *
   * @remarks
   * For good: nothing else sends from it. People never reached are cancelled; everything sent is
   * kept. Stopping a stopped campaign changes nothing.
   *
   * **Scope:** `finder:write`
   *
   * @returns The campaign
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderCampaignsByIdStop(
    request: RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCampaignDetail, RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/campaigns/{id}/stop"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderCampaignDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderCampaignsByIdStopError,
      },
      options,
    );
  }

  /**
   * Create a deal
   *
   * @remarks
   * A deal for a saved prospect, from the brand's default offer. Send `terms` to offer different
   * ones straight away, as the next version. A prospect that already has a deal gets that deal
   * back, with 200 instead of 201.
   *
   * **Scope:** `finder:write`
   *
   * @returns The deal the prospect already had
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderDealsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderDeals(
    request: RecruitAffiliatesAi.PostV1FinderDealsRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/deals"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderDealCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderDealDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderDealsError,
      },
      options,
    );
  }

  /**
   * Update a deal
   *
   * @remarks
   * New `terms` are written as the next version; once the terms are agreed they can't change (409
   * `deal_frozen`). The verdict, their ask and your notes can always change. Marking terms agreed
   * is done in the app.
   *
   * **Scope:** `finder:write`
   *
   * @returns The updated deal
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderDealsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderDealsById(
    request: RecruitAffiliatesAi.PostV1FinderDealsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderDealDetail, RecruitAffiliatesAi.PostV1FinderDealsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/deals/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderDealUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderDealDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderDealsByIdError,
      },
      options,
    );
  }

  /**
   * Add exclusions
   *
   * @remarks
   * Adds what is new; an entry already on the list is skipped, so sending the same file twice is
   * safe.
   *
   * **Scope:** `finder:write`
   *
   * @returns How many were added
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderExclusionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderExclusions(
    request: RecruitAffiliatesAi.PostV1FinderExclusionsRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderExclusionResult, RecruitAffiliatesAi.PostV1FinderExclusionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/exclusions"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderExclusionCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderExclusionResultSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderExclusionsError,
      },
      options,
    );
  }

  /**
   * Create a list
   *
   * @remarks
   * A list with the same name (any case) already on the brand is returned as it is, with 200
   * instead of 201.
   *
   * **Scope:** `finder:write`
   *
   * @returns The list that already had that name
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderListsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderLists(
    request: RecruitAffiliatesAi.PostV1FinderListsRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderList, RecruitAffiliatesAi.PostV1FinderListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/lists"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderListCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderListInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderListsError,
      },
      options,
    );
  }

  /**
   * Add or remove list members
   *
   * @remarks
   * Puts saved prospects on the list (`on: true`, the default) or takes them off. Prospects that
   * aren't saved, or belong to another brand, are skipped and not counted in `changed`.
   *
   * **Scope:** `finder:write`
   *
   * @returns How many changed
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderListsByIdMembersError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderListsByIdMembers(
    request: RecruitAffiliatesAi.PostV1FinderListsByIdMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderListMembersResult, RecruitAffiliatesAi.PostV1FinderListsByIdMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/lists/{id}/members"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderListMembersInternalSchema },
      },
      {
        success: { kind: "json", schema: finderListMembersResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderListsByIdMembersError,
      },
      options,
    );
  }

  /**
   * Move a prospect into a lane
   *
   * @remarks
   * Moves a saved prospect into a lane of the stage it's in, or back to the stage's main column
   * with `lane_id: null`. To change stage too, send `lane_id` to the stage move instead.
   *
   * **Scope:** `finder:write`
   *
   * @returns Where the card sits now
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderPipelineByDiscoveryIdLane(
    request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderLaneResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/pipeline/{discovery_id}/lane"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "discovery_id", value: request.discoveryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderLanePlacementInternalSchema },
      },
      {
        success: { kind: "json", schema: finderLaneResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdLaneError,
      },
      options,
    );
  }

  /**
   * Move a prospect to a stage
   *
   * @remarks
   * Moves a saved prospect to another stage, and into one of its lanes if you send `lane_id`.
   * `declined` and `on_hold` need a `reason`. `activated` is never set by hand: agree the terms and
   * add them to AffiliateRail in the app.
   *
   * **Scope:** `finder:write`
   *
   * @returns Where it moved from and to
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderPipelineByDiscoveryIdStage(
    request: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderStageResult, RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/pipeline/{discovery_id}/stage"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "discovery_id", value: request.discoveryId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderStageChangeInternalSchema },
      },
      {
        success: { kind: "json", schema: finderStageResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderPipelineByDiscoveryIdStageError,
      },
      options,
    );
  }

  /**
   * Update a prospect
   *
   * @remarks
   * The notes a team keeps on a prospect: who owns it, its tags, a new note, a follow-up date and
   * the do-not-contact mark. Each field sent is written; fields left out are unchanged. `note` adds
   * a note to the thread rather than replacing one. Stage changes go through the pipeline.
   *
   * **Scope:** `finder:write`
   *
   * @returns The updated prospect
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsByIdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsById(
    request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderProspectDetail, RecruitAffiliatesAi.PostV1FinderProspectsByIdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderProspectUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderProspectDetailInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsByIdError,
      },
      options,
    );
  }

  /**
   * Add a note
   *
   * @remarks
   * Adds a note to the prospect's thread. The author is `author_user_id` when you send one,
   * otherwise whoever made the key, or the account owner if they've left. Mentions aren't sent from
   * the API: an \@Name stays as text.
   *
   * Your team sees it in the app, and a `note.added` webhook goes out. With a test key, on a sample
   * prospect, the note is written and the webhook goes to your test endpoints only.
   *
   * **Scope:** `finder:write`
   *
   * @returns The new note
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsByIdNotes(
    request: RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderNote, RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}/notes"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderNoteCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderNoteInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsByIdNotesError,
      },
      options,
    );
  }

  /**
   * Reveal a prospect's email
   *
   * @remarks
   * Looks up the email address of one saved prospect. Spends one email credit, only when a usable
   * address comes back: if nothing is found the credit is refunded in the same call, and `refunded`
   * says so. A prospect already revealed costs nothing.
   *
   * Send an `Idempotency-Key`: a retry with the same key answers the first result and never spends
   * twice.
   *
   * A test key answers a sample address and spends nothing.
   *
   * **Scope:** `finder:write`
   *
   * @returns What the look found
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsByIdRevealEmail(
    request: RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderRevealResult, RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/{id}/reveal_email"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: finderRevealResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsByIdRevealEmailError,
      },
      options,
    );
  }

  /**
   * Hide prospects
   *
   * @remarks
   * Not a fit. Soft, never a delete: the rows move to the `hidden` view and `restore` brings them
   * back.
   *
   * **Scope:** `finder:write`
   *
   * @returns What was hidden
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsHideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsHide(
    request: RecruitAffiliatesAi.PostV1FinderProspectsHideRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderHideResult, RecruitAffiliatesAi.PostV1FinderProspectsHideError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/hide"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderProspectHideInternalSchema },
      },
      {
        success: { kind: "json", schema: finderHideResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsHideError,
      },
      options,
    );
  }

  /**
   * Restore hidden prospects
   *
   * @remarks
   * **Scope:** `finder:write`
   *
   * @returns What was restored
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsRestoreError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsRestore(
    request: RecruitAffiliatesAi.PostV1FinderProspectsRestoreRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderRestoreResult, RecruitAffiliatesAi.PostV1FinderProspectsRestoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/restore"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderProspectRestoreInternalSchema },
      },
      {
        success: { kind: "json", schema: finderRestoreResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsRestoreError,
      },
      options,
    );
  }

  /**
   * Save prospects
   *
   * @remarks
   * Free: saving never spends a credit. Each newly saved prospect gets a deal from the brand's
   * default offer; with no offer yet, `needs_offer` is true.
   *
   * **Scope:** `finder:write`
   *
   * @returns What was saved
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderProspectsSaveError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderProspectsSave(
    request: RecruitAffiliatesAi.PostV1FinderProspectsSaveRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderSaveResult, RecruitAffiliatesAi.PostV1FinderProspectsSaveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/prospects/save"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderProspectSaveInternalSchema },
      },
      {
        success: { kind: "json", schema: finderSaveResultInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderProspectsSaveError,
      },
      options,
    );
  }

  /**
   * Start a search
   *
   * @remarks
   * Spends one search credit and starts the search in the background. Poll `GET /searches/{id}`,
   * then read what it found with `GET /prospects`. If the search can't start, the credit comes back
   * straight away and the search answers `failed` with `credit_refunded: true`.
   *
   * Send an `Idempotency-Key`: a retry with the same key answers the first search and never spends
   * twice.
   *
   * A test key answers a `queued` search that is stored nowhere and never runs. It spends nothing.
   *
   * **Scope:** `finder:write`
   *
   * @returns The search
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderSearchesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderSearches(
    request: RecruitAffiliatesAi.PostV1FinderSearchesRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/searches"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderSearchCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderSearchInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderSearchesError,
      },
      options,
    );
  }

  /**
   * Start a clone search
   *
   * @remarks
   * Clone your best affiliates, step two. Spends one search credit and looks for creators like the
   * ones you send, on the profile you send. Leave `profile` out and the creators are read again
   * first, free, as `POST /searches/clone-profile` would.
   *
   * Poll `GET /searches/{id}` like any search. If it can't start, the credit comes back straight
   * away and the search answers `failed` with `credit_refunded: true`. A profile with no topic,
   * brand or hashtag is refused with `profile_empty` before anything is spent.
   *
   * Send an `Idempotency-Key`: a retry with the same key answers the first search and never spends
   * twice.
   *
   * A test key answers a `queued` search that is stored nowhere and never runs. It spends nothing.
   *
   * Answers 404 `feature_off` while clone search isn't switched on for the deployment.
   *
   * **Scope:** `finder:write`
   *
   * @returns The search
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderSearchesCloneError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderSearchesClone(
    request: RecruitAffiliatesAi.PostV1FinderSearchesCloneRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderSearch, RecruitAffiliatesAi.PostV1FinderSearchesCloneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/searches/clone"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderCloneSearchCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderSearchInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderSearchesCloneError,
      },
      options,
    );
  }

  /**
   * Read creators into a clone profile
   *
   * @remarks
   * Clone your best affiliates, step one. Send one to ten creators you already rate, as links or as
   * your own prospects, and get back what they have in common: topics, audience, formats, brands
   * they promote, size and hashtags. Free: no credit is spent.
   *
   * Check the profile, edit it if you like, and send it to `POST /searches/clone`. If `searchable`
   * is false the profile has nothing to search on, so add a topic, a brand or a hashtag first.
   *
   * A test key reads nobody. It parses the links like a live key and answers a profile with only
   * the platforms filled in.
   *
   * Answers 404 `feature_off` while clone search isn't switched on for the deployment.
   *
   * **Scope:** `finder:write`
   *
   * @returns The creators read and their profile
   *
   * @throws {@link RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1FinderSearchesCloneProfile(
    request: RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<FinderCloneProfile, RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/finder/searches/clone-profile"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: finderCloneProfileCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: finderCloneProfileInternalSchema },
        errorFactory: RecruitAffiliatesAi.PostV1FinderSearchesCloneProfileError,
      },
      options,
    );
  }
}

export namespace RecruitAffiliatesAi {
  export type GetV1FinderActivityRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** Only this kind of line, like `note.added`. Send several separated by commas. */
    verb?: string;
    /** One teammate's `id` from `GET /team`, or `system` for what the product did on its own */
    actor?: string;
    /** One prospect's lines */
    prospectId?: string;
    /** Only lines from this time on, ISO 8601 */
    since?: Date;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderActivityRequestSchema: Schema<GetV1FinderActivityRequest> = s.lazySchema(() =>
    s.object<GetV1FinderActivityRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      verb: s.optional(s.string()),
      actor: s.optional(s.string()),
      prospectId: s.optional(s.string().check(s.pattern("^(sample_)?fdi_"))),
      since: s.optional(s.dateTime()),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderActivityError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderActivityError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderBrandsRequest = {
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderBrandsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderBrandsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderBrandsByIdRequest = {
    /** Prefixed id (`fbr_…`) */
    id: string;
  };

  export const getV1FinderBrandsByIdRequestSchema: Schema<GetV1FinderBrandsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1FinderBrandsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?fbr_")),
    }),
  );

  export class GetV1FinderBrandsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderBrandsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderCampaignsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderCampaignsRequestSchema: Schema<GetV1FinderCampaignsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderCampaignsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderCampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderCampaignsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderCampaignsByIdRequest = {
    /** Prefixed id (`fca_…`) */
    id: string;
  };

  export const getV1FinderCampaignsByIdRequestSchema: Schema<GetV1FinderCampaignsByIdRequest> = s.lazySchema(
    () =>
      s.object<GetV1FinderCampaignsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fca_")),
      }),
  );

  export class GetV1FinderCampaignsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderCampaignsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export class GetV1FinderCreditsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderCreditsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderCreditsLedgerRequest = {
    kind?: KindSearch;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderCreditsLedgerError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderCreditsLedgerError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderDealsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderDealsRequestSchema: Schema<GetV1FinderDealsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderDealsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderDealsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderDealsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderDealsByIdRequest = {
    /** Prefixed id (`fdl_…`) */
    id: string;
  };

  export const getV1FinderDealsByIdRequestSchema: Schema<GetV1FinderDealsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1FinderDealsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?fdl_")),
    }),
  );

  export class GetV1FinderDealsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderDealsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderExclusionsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderExclusionsRequestSchema: Schema<GetV1FinderExclusionsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderExclusionsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderExclusionsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderExclusionsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderLanesRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** Only this stage's lanes */
    stage?: StageGetV1FinderLanes;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderLanesRequestSchema: Schema<GetV1FinderLanesRequest> = s.lazySchema(() =>
    s.object<GetV1FinderLanesRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      stage: s.optional(s.lazy(() => stageGetV1FinderLanesSchema)),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderLanesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderLanesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderListsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderListsRequestSchema: Schema<GetV1FinderListsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderListsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderListsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderListsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderNotificationsRequest = {
    /** Whose notifications. Defaults to the account owner. */
    userId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderNotificationsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderPipelineRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    channel?: Channel;
    country?: string;
    /** A user id, or `unassigned` */
    assignee?: string;
    /** Prefixed id (`fls_…`) */
    listId?: string;
    tag?: string;
  };

  export const getV1FinderPipelineRequestSchema: Schema<GetV1FinderPipelineRequest> = s.lazySchema(() =>
    s.object<GetV1FinderPipelineRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      channel: s.optional(s.lazy(() => channelSchema)),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      assignee: s.optional(s.string()),
      listId: s.optional(s.string().check(s.pattern("^(sample_)?fls_"))),
      tag: s.optional(s.string().check(s.maxLength(40))),
    }),
  );

  export class GetV1FinderPipelineError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderPipelineError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderProspectsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** Default `discover`: matches scoring 60 and over, not saved-away, not hidden */
    view?: View;
    channel?: Channel;
    fit?: Fit;
    /** Matches a name, domain or handle */
    search?: string;
    country?: string;
    language?: string;
    /** Only prospects whose content names this competitor */
    competitor?: string;
    stage?: Stage;
    hasEmail?: HasEmail;
    /** A user id, or `unassigned` */
    assignee?: string;
    /** Prefixed id (`fls_…`) */
    listId?: string;
    /** Default `fit`: best score first */
    sort?: Sort;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderProspectsRequestSchema: Schema<GetV1FinderProspectsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderProspectsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      view: s.optional(s.lazy(() => viewSchema)),
      channel: s.optional(s.lazy(() => channelSchema)),
      fit: s.optional(s.lazy(() => fitSchema)),
      search: s.optional(s.string().check(s.maxLength(80))),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      language: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      competitor: s.optional(s.string().check(s.maxLength(80))),
      stage: s.optional(s.lazy(() => stageSchema)),
      hasEmail: s.optional(s.lazy(() => hasEmailSchema)),
      assignee: s.optional(s.string()),
      listId: s.optional(s.string().check(s.pattern("^(sample_)?fls_"))),
      sort: s.optional(s.lazy(() => sortSchema)),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderProspectsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderProspectsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderProspectsByIdRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
  };

  export const getV1FinderProspectsByIdRequestSchema: Schema<GetV1FinderProspectsByIdRequest> = s.lazySchema(
    () =>
      s.object<GetV1FinderProspectsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
      }),
  );

  export class GetV1FinderProspectsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderProspectsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderProspectsByIdActivityRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
    /** Only this kind of line, like `note.added`. Send several separated by commas. */
    verb?: string;
    /** Only lines from this time on, ISO 8601 */
    since?: Date;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderProspectsByIdActivityRequestSchema: Schema<GetV1FinderProspectsByIdActivityRequest> =
    s.lazySchema(() =>
      s.object<GetV1FinderProspectsByIdActivityRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
        verb: s.optional(s.string()),
        since: s.optional(s.dateTime()),
        limit: s.optional(s.string()),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetV1FinderProspectsByIdActivityError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderProspectsByIdActivityError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderProspectsByIdNotesRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderProspectsByIdNotesRequestSchema: Schema<GetV1FinderProspectsByIdNotesRequest> =
    s.lazySchema(() =>
      s.object<GetV1FinderProspectsByIdNotesRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
        limit: s.optional(s.string()),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetV1FinderProspectsByIdNotesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderProspectsByIdNotesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderRequestsRequest = {
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderRequestsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderSavedRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** Default `saved` */
    view?: ViewGetV1FinderSaved;
    channel?: Channel;
    fit?: Fit;
    /** Matches a name, domain or handle */
    search?: string;
    country?: string;
    language?: string;
    /** Only prospects whose content names this competitor */
    competitor?: string;
    stage?: Stage;
    hasEmail?: HasEmail;
    /** A user id, or `unassigned` */
    assignee?: string;
    /** Prefixed id (`fls_…`) */
    listId?: string;
    /** Default `fit`: best score first */
    sort?: Sort;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderSavedRequestSchema: Schema<GetV1FinderSavedRequest> = s.lazySchema(() =>
    s.object<GetV1FinderSavedRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      view: s.optional(s.lazy(() => viewGetV1FinderSavedSchema)),
      channel: s.optional(s.lazy(() => channelSchema)),
      fit: s.optional(s.lazy(() => fitSchema)),
      search: s.optional(s.string().check(s.maxLength(80))),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      language: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      competitor: s.optional(s.string().check(s.maxLength(80))),
      stage: s.optional(s.lazy(() => stageSchema)),
      hasEmail: s.optional(s.lazy(() => hasEmailSchema)),
      assignee: s.optional(s.string()),
      listId: s.optional(s.string().check(s.pattern("^(sample_)?fls_"))),
      sort: s.optional(s.lazy(() => sortSchema)),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderSavedError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSavedError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderSearchesRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderSearchesRequestSchema: Schema<GetV1FinderSearchesRequest> = s.lazySchema(() =>
    s.object<GetV1FinderSearchesRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderSearchesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSearchesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderSearchesByIdRequest = {
    /** Prefixed id (`fsc_…`) */
    id: string;
  };

  export const getV1FinderSearchesByIdRequestSchema: Schema<GetV1FinderSearchesByIdRequest> = s.lazySchema(
    () =>
      s.object<GetV1FinderSearchesByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fsc_")),
      }),
  );

  export class GetV1FinderSearchesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSearchesByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderSegmentsRequest = {
    /** Which brand. Defaults to the organization's oldest. */
    brandId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderSegmentsRequestSchema: Schema<GetV1FinderSegmentsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderSegmentsRequest>({
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSegmentsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderSegmentsByIdMembersRequest = {
    /** Prefixed id (`fseg_…`) */
    id: string;
    /** Default `fit`: best score first */
    sort?: Sort;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderSegmentsByIdMembersRequestSchema: Schema<GetV1FinderSegmentsByIdMembersRequest> =
    s.lazySchema(() =>
      s.object<GetV1FinderSegmentsByIdMembersRequest>({
        id: s.string().check(s.pattern("^(sample_)?fseg_")),
        sort: s.optional(s.lazy(() => sortSchema)),
        limit: s.optional(s.string()),
        cursor: s.optional(s.string()),
      }),
    );

  export class GetV1FinderSegmentsByIdMembersError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSegmentsByIdMembersError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export class GetV1FinderSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderSettingsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderTeamRequest = {
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export class GetV1FinderTeamError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderTeamError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderThreadsRequest = {
    /**
     * `replies` (the default): every thread they've written on. `needs_reply`: their message is the
     * latest and it's interested or a question. `snoozed`, or `all` for everything sent.
     */
    view?: ViewGetV1FinderThreads;
    /** One kind of reply */
    filter?: Filter;
    /** One mailbox, from `GET /settings` */
    inboxId?: string;
    /** A teammate's `user_id` from `GET /team`, or `unassigned` */
    ownerUserId?: string;
    stage?: Stage;
    /** Prefixed id (`fca_…`) */
    campaignId?: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** `next_cursor` from the previous page, with the same filters */
    cursor?: string;
  };

  export const getV1FinderThreadsRequestSchema: Schema<GetV1FinderThreadsRequest> = s.lazySchema(() =>
    s.object<GetV1FinderThreadsRequest>({
      view: s.optional(s.lazy(() => viewGetV1FinderThreadsSchema)),
      filter: s.optional(s.lazy(() => filterSchema)),
      inboxId: s.optional(s.string().check(s.pattern("^(sample_)?fin_"))),
      ownerUserId: s.optional(s.string()),
      stage: s.optional(s.lazy(() => stageSchema)),
      campaignId: s.optional(s.string().check(s.pattern("^(sample_)?fca_"))),
      limit: s.optional(s.string()),
      cursor: s.optional(s.string()),
    }),
  );

  export class GetV1FinderThreadsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderThreadsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type GetV1FinderThreadsByIdRequest = {
    /** Prefixed id (`fth_…`) */
    id: string;
  };

  export const getV1FinderThreadsByIdRequestSchema: Schema<GetV1FinderThreadsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1FinderThreadsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?fth_")),
    }),
  );

  export class GetV1FinderThreadsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1FinderThreadsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderAskRequest = {
    body: FinderAskCreate;
  };

  export class PostV1FinderAskError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderAskError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderBrandsByIdRequest = {
    /** Prefixed id (`fbr_…`) */
    id: string;
    body: FinderBrandUpdate;
  };

  export const postV1FinderBrandsByIdRequestSchema: Schema<PostV1FinderBrandsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1FinderBrandsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?fbr_")),
      body: finderBrandUpdateSchema,
    }),
  );

  export class PostV1FinderBrandsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderBrandsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderCampaignsRequest = {
    body: FinderCampaignCreate;
  };

  export class PostV1FinderCampaignsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderCampaignsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderCampaignsByIdPauseRequest = {
    /** Prefixed id (`fca_…`) */
    id: string;
  };

  export const postV1FinderCampaignsByIdPauseRequestSchema: Schema<PostV1FinderCampaignsByIdPauseRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderCampaignsByIdPauseRequest>({
        id: s.string().check(s.pattern("^(sample_)?fca_")),
      }),
    );

  export class PostV1FinderCampaignsByIdPauseError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderCampaignsByIdPauseError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderCampaignsByIdResumeRequest = {
    /** Prefixed id (`fca_…`) */
    id: string;
  };

  export const postV1FinderCampaignsByIdResumeRequestSchema: Schema<PostV1FinderCampaignsByIdResumeRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderCampaignsByIdResumeRequest>({
        id: s.string().check(s.pattern("^(sample_)?fca_")),
      }),
    );

  export class PostV1FinderCampaignsByIdResumeError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderCampaignsByIdResumeError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderCampaignsByIdStopRequest = {
    /** Prefixed id (`fca_…`) */
    id: string;
  };

  export const postV1FinderCampaignsByIdStopRequestSchema: Schema<PostV1FinderCampaignsByIdStopRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderCampaignsByIdStopRequest>({
        id: s.string().check(s.pattern("^(sample_)?fca_")),
      }),
    );

  export class PostV1FinderCampaignsByIdStopError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderCampaignsByIdStopError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderDealsRequest = {
    body: FinderDealCreate;
  };

  export class PostV1FinderDealsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderDealsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderDealsByIdRequest = {
    /** Prefixed id (`fdl_…`) */
    id: string;
    body: FinderDealUpdate;
  };

  export const postV1FinderDealsByIdRequestSchema: Schema<PostV1FinderDealsByIdRequest> = s.lazySchema(() =>
    s.object<PostV1FinderDealsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?fdl_")),
      body: finderDealUpdateSchema,
    }),
  );

  export class PostV1FinderDealsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderDealsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderExclusionsRequest = {
    body: FinderExclusionCreate;
  };

  export class PostV1FinderExclusionsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderExclusionsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderListsRequest = {
    body: FinderListCreate;
  };

  export class PostV1FinderListsError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderListsError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderListsByIdMembersRequest = {
    /** Prefixed id (`fls_…`) */
    id: string;
    body: FinderListMembers;
  };

  export const postV1FinderListsByIdMembersRequestSchema: Schema<PostV1FinderListsByIdMembersRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderListsByIdMembersRequest>({
        id: s.string().check(s.pattern("^(sample_)?fls_")),
        body: finderListMembersSchema,
      }),
    );

  export class PostV1FinderListsByIdMembersError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderListsByIdMembersError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderPipelineByDiscoveryIdLaneRequest = {
    /** Prefixed id (`fdi_…`) */
    discoveryId: string;
    body: FinderLanePlacement;
  };

  export const postV1FinderPipelineByDiscoveryIdLaneRequestSchema: Schema<PostV1FinderPipelineByDiscoveryIdLaneRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderPipelineByDiscoveryIdLaneRequest>({
        discoveryId: s.string().check(s.pattern("^(sample_)?fdi_")),
        body: finderLanePlacementSchema,
      }),
    );

  export class PostV1FinderPipelineByDiscoveryIdLaneError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderPipelineByDiscoveryIdLaneError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderPipelineByDiscoveryIdStageRequest = {
    /** Prefixed id (`fdi_…`) */
    discoveryId: string;
    body: FinderStageChange;
  };

  export const postV1FinderPipelineByDiscoveryIdStageRequestSchema: Schema<PostV1FinderPipelineByDiscoveryIdStageRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderPipelineByDiscoveryIdStageRequest>({
        discoveryId: s.string().check(s.pattern("^(sample_)?fdi_")),
        body: finderStageChangeSchema,
      }),
    );

  export class PostV1FinderPipelineByDiscoveryIdStageError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderPipelineByDiscoveryIdStageError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsByIdRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
    body: FinderProspectUpdate;
  };

  export const postV1FinderProspectsByIdRequestSchema: Schema<PostV1FinderProspectsByIdRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderProspectsByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
        body: finderProspectUpdateSchema,
      }),
    );

  export class PostV1FinderProspectsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsByIdError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsByIdNotesRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
    body: FinderNoteCreate;
  };

  export const postV1FinderProspectsByIdNotesRequestSchema: Schema<PostV1FinderProspectsByIdNotesRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderProspectsByIdNotesRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
        body: finderNoteCreateSchema,
      }),
    );

  export class PostV1FinderProspectsByIdNotesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsByIdNotesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsByIdRevealEmailRequest = {
    /** Prefixed id (`fdi_…`) */
    id: string;
  };

  export const postV1FinderProspectsByIdRevealEmailRequestSchema: Schema<PostV1FinderProspectsByIdRevealEmailRequest> =
    s.lazySchema(() =>
      s.object<PostV1FinderProspectsByIdRevealEmailRequest>({
        id: s.string().check(s.pattern("^(sample_)?fdi_")),
      }),
    );

  export class PostV1FinderProspectsByIdRevealEmailError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsByIdRevealEmailError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsHideRequest = {
    body: FinderProspectHide;
  };

  export class PostV1FinderProspectsHideError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsHideError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsRestoreRequest = {
    body: FinderProspectRestore;
  };

  export class PostV1FinderProspectsRestoreError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsRestoreError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderProspectsSaveRequest = {
    body: FinderProspectSave;
  };

  export class PostV1FinderProspectsSaveError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderProspectsSaveError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderSearchesRequest = {
    body: FinderSearchCreate;
  };

  export class PostV1FinderSearchesError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderSearchesError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderSearchesCloneRequest = {
    body: FinderCloneSearchCreate;
  };

  export class PostV1FinderSearchesCloneError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderSearchesCloneError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }

  export type PostV1FinderSearchesCloneProfileRequest = {
    body: FinderCloneProfileCreate;
  };

  export class PostV1FinderSearchesCloneProfileError extends ApiError {
    declare readonly payload:
      | Declared<"finderError", FinderError>
      | Declared<"finderError2", FinderError>
      | Declared<"finderError3", FinderError>
      | Declared<"finderError4", FinderError>
      | Declared<"finderError5", FinderError>
      | Declared<"finderError6", FinderError>
      | Declared<"finderError7", FinderError>
      | Declared<"finderError8", FinderError>
      | Declared<"finderError9", FinderError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1FinderSearchesCloneProfileError> = [
      { on: 400, kind: "finderError", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 401, kind: "finderError2", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 402, kind: "finderError3", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 403, kind: "finderError4", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 404, kind: "finderError5", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 409, kind: "finderError6", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 422, kind: "finderError7", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 429, kind: "finderError8", decode: { kind: "json", schema: finderErrorInternalSchema } },
      { on: 501, kind: "finderError9", decode: { kind: "json", schema: finderErrorInternalSchema } },
    ];
  }
}
