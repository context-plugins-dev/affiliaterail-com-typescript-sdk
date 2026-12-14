export { AffiliaterailComClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { ApiKeys } from "./resources/api-keys.js";
export { Applications } from "./resources/applications.js";
export { Balances } from "./resources/balances.js";
export { Clicks } from "./resources/clicks.js";
export { CommissionRules } from "./resources/commission-rules.js";
export { Commissions } from "./resources/commissions.js";
export { Coupons } from "./resources/coupons.js";
export { Customers } from "./resources/customers.js";
export { Groups } from "./resources/groups.js";
export { Links } from "./resources/links.js";
export { Messaging } from "./resources/messaging.js";
export { Partners } from "./resources/partners.js";
export { PayoutBatches } from "./resources/payout-batches.js";
export { Payouts } from "./resources/payouts.js";
export { Programs } from "./resources/programs.js";
export { RecruitAffiliatesWebhooks } from "./resources/recruit-affiliates-webhooks.js";
export { RecruitAffiliatesAi } from "./resources/recruit-affiliates-ai.js";
export { Referrals } from "./resources/referrals.js";
export { Reports } from "./resources/reports.js";
export { Resources } from "./resources/resources.js";
export { Risk } from "./resources/risk.js";
export { Sales } from "./resources/sales.js";
export { Tags } from "./resources/tags.js";
export { TaxForms } from "./resources/tax-forms.js";
export { WebhookEndpoints } from "./resources/webhook-endpoints.js";

export { Action, actionSchema } from "./models/action.js";
export { ActivityOutcome, activityOutcomeSchema } from "./models/activity-outcome.js";
export { actorSchema, type Actor } from "./models/actor.js";
export { applicationSchema, type Application } from "./models/application.js";
export { applicationListSchema, type ApplicationList } from "./models/application-list.js";
export { applicationRejectSchema, type ApplicationReject } from "./models/application-reject.js";
export { ApprovalMode, approvalModeSchema } from "./models/approval-mode.js";
export { audienceSchema, type Audience } from "./models/audience.js";
export { authorSchema, type Author } from "./models/author.js";
export { balanceSchema, type Balance } from "./models/balance.js";
export { balanceListSchema, type BalanceList } from "./models/balance-list.js";
export { BillingType, billingTypeSchema } from "./models/billing-type.js";
export { branchSchema, type Branch } from "./models/branch.js";
export { branchWithoutPositionSchema, type BranchWithoutPosition } from "./models/branch-without-position.js";
export { brandSchema, type Brand } from "./models/brand.js";
export { campaignSchema, type Campaign } from "./models/campaign.js";
export { campaignListSchema, type CampaignList } from "./models/campaign-list.js";
export { campaignSendSchema, type CampaignSend } from "./models/campaign-send.js";
export { Channel, channelSchema } from "./models/channel.js";
export { clickSchema, type Click } from "./models/click.js";
export { clickCreateSchema, type ClickCreate } from "./models/click-create.js";
export { clickListSchema, type ClickList } from "./models/click-list.js";
export { Code, codeSchema } from "./models/code.js";
export { columnSchema, type Column } from "./models/column.js";
export { commissionSchema, type Commission } from "./models/commission.js";
export { commissionCreateSchema, type CommissionCreate } from "./models/commission-create.js";
export { commissionDecisionSchema, type CommissionDecision } from "./models/commission-decision.js";
export { commissionListSchema, type CommissionList } from "./models/commission-list.js";
export { commissionRejectSchema, type CommissionReject } from "./models/commission-reject.js";
export { competitorSchema, type Competitor } from "./models/competitor.js";
export { conditionSchema, type Condition } from "./models/condition.js";
export { conditionRuleBranchSchema, type ConditionRuleBranch } from "./models/condition-rule-branch.js";
export {
  conditionRuleBranchAnyOfSchema,
  type ConditionRuleBranchAnyOf,
} from "./models/unions/condition-rule-branch-any-of.js";
export {
  conditionRuleBranchWithAnySchema,
  type ConditionRuleBranchWithAny,
} from "./models/condition-rule-branch-with-any.js";
export {
  conditionRuleBranchWithNotSchema,
  type ConditionRuleBranchWithNot,
} from "./models/condition-rule-branch-with-not.js";
export { countDeltaSchema, type CountDelta } from "./models/count-delta.js";
export { countsSchema, type Counts } from "./models/counts.js";
export { couponSchema, type Coupon } from "./models/coupon.js";
export { couponCreateSchema, type CouponCreate } from "./models/coupon-create.js";
export { couponListSchema, type CouponList } from "./models/coupon-list.js";
export { couponUpdateSchema, type CouponUpdate } from "./models/coupon-update.js";
export { createdSchema, type Created } from "./models/created.js";
export { customerSchema, type Customer } from "./models/customer.js";
export { customerCreateSchema, type CustomerCreate } from "./models/customer-create.js";
export { customerListSchema, type CustomerList } from "./models/customer-list.js";
export { customerUpdateSchema, type CustomerUpdate } from "./models/customer-update.js";
export {
  customerAffiliaterailComRiskApiSchema,
  type CustomerAffiliaterailComRiskApi,
} from "./models/customer-affiliaterail-com-risk-api.js";
export { datumSchema, type Datum } from "./models/datum.js";
export { dealSchema, type Deal } from "./models/deal.js";
export { deletedSchema, type Deleted } from "./models/deleted.js";
export { Deliverability, deliverabilitySchema } from "./models/deliverability.js";
export { Dimension, dimensionSchema } from "./models/dimension.js";
export { Direction, directionSchema } from "./models/direction.js";
export { doNotContactSchema, type DoNotContact } from "./models/do-not-contact.js";
export {
  doNotContactFinderProspectUpdateSchema,
  type DoNotContactFinderProspectUpdate,
} from "./models/do-not-contact-finder-prospect-update.js";
export { drillDownConfigSchema, type DrillDownConfig } from "./models/drill-down-config.js";
export { durationSchema, type Duration } from "./models/duration.js";
export { entryModelSchema, type EntryModel } from "./models/entry-model.js";
export { errorSchema, type Error } from "./models/error.js";
export {
  errorAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
  type ErrorAffiliaterailComRecruitAffiliatesWebhooksApi,
} from "./models/error-affiliaterail-com-recruit-affiliates-webhooks-api.js";
export { errorErrorSchema, type ErrorError } from "./models/error-error.js";
export { errorWithTypeSchema, type ErrorWithType } from "./models/error-with-type.js";
export {
  errorWithTypeAffiliaterailComTaxFormsApiSchema,
  type ErrorWithTypeAffiliaterailComTaxFormsApi,
} from "./models/error-with-type-affiliaterail-com-tax-forms-api.js";
export { excludedSchema, type Excluded } from "./models/excluded.js";
export { finderActivitySchema, type FinderActivity } from "./models/finder-activity.js";
export { finderActivityPageSchema, type FinderActivityPage } from "./models/finder-activity-page.js";
export { finderAskSchema, type FinderAsk } from "./models/finder-ask.js";
export { finderAskCreateSchema, type FinderAskCreate } from "./models/finder-ask-create.js";
export { finderBrandSchema, type FinderBrand } from "./models/finder-brand.js";
export { finderBrandDetailSchema, type FinderBrandDetail } from "./models/finder-brand-detail.js";
export { finderBrandPageSchema, type FinderBrandPage } from "./models/finder-brand-page.js";
export { finderBrandUpdateSchema, type FinderBrandUpdate } from "./models/finder-brand-update.js";
export { finderCampaignSchema, type FinderCampaign } from "./models/finder-campaign.js";
export { finderCampaignCreateSchema, type FinderCampaignCreate } from "./models/finder-campaign-create.js";
export { finderCampaignDetailSchema, type FinderCampaignDetail } from "./models/finder-campaign-detail.js";
export { finderCampaignPageSchema, type FinderCampaignPage } from "./models/finder-campaign-page.js";
export { finderCampaignStatsSchema, type FinderCampaignStats } from "./models/finder-campaign-stats.js";
export { finderCloneProfileSchema, type FinderCloneProfile } from "./models/finder-clone-profile.js";
export {
  finderCloneProfileBodySchema,
  type FinderCloneProfileBody,
} from "./models/finder-clone-profile-body.js";
export {
  finderCloneProfileCreateSchema,
  type FinderCloneProfileCreate,
} from "./models/finder-clone-profile-create.js";
export {
  finderCloneSearchCreateSchema,
  type FinderCloneSearchCreate,
} from "./models/finder-clone-search-create.js";
export { finderCloneSeedSchema, type FinderCloneSeed } from "./models/finder-clone-seed.js";
export { finderCompetitorSchema, type FinderCompetitor } from "./models/finder-competitor.js";
export { finderCreditBalanceSchema, type FinderCreditBalance } from "./models/finder-credit-balance.js";
export { finderCreditEntrySchema, type FinderCreditEntry } from "./models/finder-credit-entry.js";
export {
  finderCreditEntryPageSchema,
  type FinderCreditEntryPage,
} from "./models/finder-credit-entry-page.js";
export { finderCreditsSchema, type FinderCredits } from "./models/finder-credits.js";
export { finderDealSchema, type FinderDeal } from "./models/finder-deal.js";
export { finderDealCreateSchema, type FinderDealCreate } from "./models/finder-deal-create.js";
export { finderDealDetailSchema, type FinderDealDetail } from "./models/finder-deal-detail.js";
export { finderDealPageSchema, type FinderDealPage } from "./models/finder-deal-page.js";
export { finderDealRateSchema, type FinderDealRate } from "./models/finder-deal-rate.js";
export { finderDealTermsSchema, type FinderDealTerms } from "./models/finder-deal-terms.js";
export { finderDealUpdateSchema, type FinderDealUpdate } from "./models/finder-deal-update.js";
export { finderDealVersionSchema, type FinderDealVersion } from "./models/finder-deal-version.js";
export { finderErrorSchema, type FinderError } from "./models/finder-error.js";
export { finderErrorErrorSchema, type FinderErrorError } from "./models/finder-error-error.js";
export { finderEvidenceSchema, type FinderEvidence } from "./models/finder-evidence.js";
export { finderExclusionSchema, type FinderExclusion } from "./models/finder-exclusion.js";
export { finderExclusionCreateSchema, type FinderExclusionCreate } from "./models/finder-exclusion-create.js";
export { finderExclusionPageSchema, type FinderExclusionPage } from "./models/finder-exclusion-page.js";
export { finderExclusionResultSchema, type FinderExclusionResult } from "./models/finder-exclusion-result.js";
export { finderHideResultSchema, type FinderHideResult } from "./models/finder-hide-result.js";
export { finderInboxSchema, type FinderInbox } from "./models/finder-inbox.js";
export { finderLaneSchema, type FinderLane } from "./models/finder-lane.js";
export { finderLanePageSchema, type FinderLanePage } from "./models/finder-lane-page.js";
export { finderLanePlacementSchema, type FinderLanePlacement } from "./models/finder-lane-placement.js";
export { finderLaneResultSchema, type FinderLaneResult } from "./models/finder-lane-result.js";
export { finderListSchema, type FinderList } from "./models/finder-list.js";
export { finderListCreateSchema, type FinderListCreate } from "./models/finder-list-create.js";
export { finderListMembersSchema, type FinderListMembers } from "./models/finder-list-members.js";
export {
  finderListMembersResultSchema,
  type FinderListMembersResult,
} from "./models/finder-list-members-result.js";
export { finderListPageSchema, type FinderListPage } from "./models/finder-list-page.js";
export { finderMetricSchema, type FinderMetric } from "./models/finder-metric.js";
export { finderNoteSchema, type FinderNote } from "./models/finder-note.js";
export { finderNoteCreateSchema, type FinderNoteCreate } from "./models/finder-note-create.js";
export { finderNotePageSchema, type FinderNotePage } from "./models/finder-note-page.js";
export { finderNotificationSchema, type FinderNotification } from "./models/finder-notification.js";
export {
  finderNotificationPageSchema,
  type FinderNotificationPage,
} from "./models/finder-notification-page.js";
export { finderPipelineSchema, type FinderPipeline } from "./models/finder-pipeline.js";
export { finderPipelineCardSchema, type FinderPipelineCard } from "./models/finder-pipeline-card.js";
export { finderPipelineMetricSchema, type FinderPipelineMetric } from "./models/finder-pipeline-metric.js";
export { finderProspectSchema, type FinderProspect } from "./models/finder-prospect.js";
export { finderProspectDetailSchema, type FinderProspectDetail } from "./models/finder-prospect-detail.js";
export { finderProspectHideSchema, type FinderProspectHide } from "./models/finder-prospect-hide.js";
export { finderProspectPageSchema, type FinderProspectPage } from "./models/finder-prospect-page.js";
export { finderProspectRestoreSchema, type FinderProspectRestore } from "./models/finder-prospect-restore.js";
export { finderProspectSaveSchema, type FinderProspectSave } from "./models/finder-prospect-save.js";
export { finderProspectUpdateSchema, type FinderProspectUpdate } from "./models/finder-prospect-update.js";
export {
  finderRequestLogEntrySchema,
  type FinderRequestLogEntry,
} from "./models/finder-request-log-entry.js";
export { finderRequestPageSchema, type FinderRequestPage } from "./models/finder-request-page.js";
export { finderRestoreResultSchema, type FinderRestoreResult } from "./models/finder-restore-result.js";
export { finderRevealResultSchema, type FinderRevealResult } from "./models/finder-reveal-result.js";
export { finderSaveResultSchema, type FinderSaveResult } from "./models/finder-save-result.js";
export {
  finderSavedProspectPageSchema,
  type FinderSavedProspectPage,
} from "./models/finder-saved-prospect-page.js";
export { finderScanSchema, type FinderScan } from "./models/finder-scan.js";
export { finderSearchSchema, type FinderSearch } from "./models/finder-search.js";
export { finderSearchCreateSchema, type FinderSearchCreate } from "./models/finder-search-create.js";
export { finderSearchPageSchema, type FinderSearchPage } from "./models/finder-search-page.js";
export { finderSegmentSchema, type FinderSegment } from "./models/finder-segment.js";
export { finderSegmentPageSchema, type FinderSegmentPage } from "./models/finder-segment-page.js";
export { finderSettingsSchema, type FinderSettings } from "./models/finder-settings.js";
export { finderStageChangeSchema, type FinderStageChange } from "./models/finder-stage-change.js";
export { finderStageResultSchema, type FinderStageResult } from "./models/finder-stage-result.js";
export { finderTargetingSchema, type FinderTargeting } from "./models/finder-targeting.js";
export { finderTeamMemberSchema, type FinderTeamMember } from "./models/finder-team-member.js";
export { finderTeamMemberPageSchema, type FinderTeamMemberPage } from "./models/finder-team-member-page.js";
export { finderThreadSchema, type FinderThread } from "./models/finder-thread.js";
export { finderThreadDetailSchema, type FinderThreadDetail } from "./models/finder-thread-detail.js";
export { finderThreadMessageSchema, type FinderThreadMessage } from "./models/finder-thread-message.js";
export { finderThreadPageSchema, type FinderThreadPage } from "./models/finder-thread-page.js";
export { finderWebhookDeletedSchema, type FinderWebhookDeleted } from "./models/finder-webhook-deleted.js";
export { finderWebhookDeliverySchema, type FinderWebhookDelivery } from "./models/finder-webhook-delivery.js";
export {
  finderWebhookDeliveryPageSchema,
  type FinderWebhookDeliveryPage,
} from "./models/finder-webhook-delivery-page.js";
export { finderWebhookEndpointSchema, type FinderWebhookEndpoint } from "./models/finder-webhook-endpoint.js";
export {
  finderWebhookEndpointCreateSchema,
  type FinderWebhookEndpointCreate,
} from "./models/finder-webhook-endpoint-create.js";
export {
  finderWebhookEndpointPageSchema,
  type FinderWebhookEndpointPage,
} from "./models/finder-webhook-endpoint-page.js";
export {
  finderWebhookEndpointUpdateSchema,
  type FinderWebhookEndpointUpdate,
} from "./models/finder-webhook-endpoint-update.js";
export {
  finderWebhookEndpointWithSecretSchema,
  type FinderWebhookEndpointWithSecret,
} from "./models/finder-webhook-endpoint-with-secret.js";
export { finderWebhookReplaySchema, type FinderWebhookReplay } from "./models/finder-webhook-replay.js";
export { finderWebhookTestSchema, type FinderWebhookTest } from "./models/finder-webhook-test.js";
export {
  finderWebhookTestResultSchema,
  type FinderWebhookTestResult,
} from "./models/finder-webhook-test-result.js";
export { Fit, fitSchema } from "./models/fit.js";
export { groupSchema, type Group } from "./models/group.js";
export { groupCreateSchema, type GroupCreate } from "./models/group-create.js";
export { groupListSchema, type GroupList } from "./models/group-list.js";
export { groupUpdateSchema, type GroupUpdate } from "./models/group-update.js";
export { HideReason, hideReasonSchema } from "./models/hide-reason.js";
export { inboundSigningSchema, type InboundSigning } from "./models/inbound-signing.js";
export { inboundSigningUpdateSchema, type InboundSigningUpdate } from "./models/inbound-signing-update.js";
export { Interval, intervalSchema } from "./models/interval.js";
export { Kind, kindSchema } from "./models/kind.js";
export { KindActor, kindActorSchema } from "./models/kind-actor.js";
export {
  KindAffiliaterailComRecruitAffiliatesWebhooksApi,
  kindAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
} from "./models/kind-affiliaterail-com-recruit-affiliates-webhooks-api.js";
export {
  KindAffiliaterailComRecruitAffiliatesAiApi,
  kindAffiliaterailComRecruitAffiliatesAiApiSchema,
} from "./models/kind-affiliaterail-com-recruit-affiliates-ai-api.js";
export {
  KindAffiliaterailComResourcesApi,
  kindAffiliaterailComResourcesApiSchema,
} from "./models/kind-affiliaterail-com-resources-api.js";
export { KindDuration, kindDurationSchema } from "./models/kind-duration.js";
export { KindFinderCloneSeed, kindFinderCloneSeedSchema } from "./models/kind-finder-clone-seed.js";
export {
  KindFinderWebhookEndpointCreate,
  kindFinderWebhookEndpointCreateSchema,
} from "./models/kind-finder-webhook-endpoint-create.js";
export { KindSearch, kindSearchSchema } from "./models/kind-search.js";
export { KindSource, kindSourceSchema } from "./models/kind-source.js";
export { LastDirection, lastDirectionSchema } from "./models/last-direction.js";
export { linkSchema, type Link } from "./models/link.js";
export { linkCreateSchema, type LinkCreate } from "./models/link-create.js";
export { linkListSchema, type LinkList } from "./models/link-list.js";
export { linkUpdateSchema, type LinkUpdate } from "./models/link-update.js";
export { listSchema, type List } from "./models/list.js";
export { magicLinkSchema, type MagicLink } from "./models/magic-link.js";
export {
  maturingCommissionListSchema,
  type MaturingCommissionList,
} from "./models/maturing-commission-list.js";
export { Method, methodSchema } from "./models/method.js";
export { moneyDeltaSchema, type MoneyDelta } from "./models/money-delta.js";
export { Op, opSchema } from "./models/op.js";
export { partnerSchema, type Partner } from "./models/partner.js";
export { partnerCreateSchema, type PartnerCreate } from "./models/partner-create.js";
export { partnerListSchema, type PartnerList } from "./models/partner-list.js";
export { partnerStatsSchema, type PartnerStats } from "./models/partner-stats.js";
export { partnerUpdateSchema, type PartnerUpdate } from "./models/partner-update.js";
export {
  partnerAffiliaterailComRiskApiSchema,
  type PartnerAffiliaterailComRiskApi,
} from "./models/partner-affiliaterail-com-risk-api.js";
export { payoutSchema, type Payout } from "./models/payout.js";
export { payoutBatchSchema, type PayoutBatch } from "./models/payout-batch.js";
export { payoutBatchCreateSchema, type PayoutBatchCreate } from "./models/payout-batch-create.js";
export { payoutBatchListSchema, type PayoutBatchList } from "./models/payout-batch-list.js";
export { payoutBatchRunSchema, type PayoutBatchRun } from "./models/payout-batch-run.js";
export { payoutListSchema, type PayoutList } from "./models/payout-list.js";
export { payoutMarkPaidSchema, type PayoutMarkPaid } from "./models/payout-mark-paid.js";
export { PayoutMethod, payoutMethodSchema } from "./models/payout-method.js";
export { PayoutTerm, payoutTermSchema } from "./models/payout-term.js";
export { Platform, platformSchema } from "./models/platform.js";
export { Previous, previousSchema } from "./models/previous.js";
export { Processor, processorSchema } from "./models/processor.js";
export { profileSchema, type Profile } from "./models/profile.js";
export { programSchema, type Program } from "./models/program.js";
export { programListSchema, type ProgramList } from "./models/program-list.js";
export { programStatsSchema, type ProgramStats } from "./models/program-stats.js";
export { programUpdateSchema, type ProgramUpdate } from "./models/program-update.js";
export { RateType, rateTypeSchema } from "./models/rate-type.js";
export { Reason, reasonSchema } from "./models/reason.js";
export { ReasonDoNotContact, reasonDoNotContactSchema } from "./models/reason-do-not-contact.js";
export { referralSchema, type Referral } from "./models/referral.js";
export { referralListSchema, type ReferralList } from "./models/referral-list.js";
export { refundResultSchema, type RefundResult } from "./models/refund-result.js";
export { rejectedSchema, type Rejected } from "./models/rejected.js";
export { reportSchema, type Report } from "./models/report.js";
export { reportDeltaSchema, type ReportDelta } from "./models/report-delta.js";
export { reportPeriodSchema, type ReportPeriod } from "./models/report-period.js";
export { reportRowSchema, type ReportRow } from "./models/report-row.js";
export { requestSchema, type Request } from "./models/request.js";
export { resourceSchema, type Resource } from "./models/resource.js";
export { resourceCreateSchema, type ResourceCreate } from "./models/resource-create.js";
export { resourceListSchema, type ResourceList } from "./models/resource-list.js";
export { resourceUpdateSchema, type ResourceUpdate } from "./models/resource-update.js";
export { responseSchema, type Response } from "./models/response.js";
export { riskFlagSchema, type RiskFlag } from "./models/risk-flag.js";
export { riskFlagListSchema, type RiskFlagList } from "./models/risk-flag-list.js";
export { riskFlagResolveSchema, type RiskFlagResolve } from "./models/risk-flag-resolve.js";
export { Role, roleSchema } from "./models/role.js";
export { ruleSchema, type Rule } from "./models/rule.js";
export { ruleBranchSchema, type RuleBranch } from "./models/rule-branch.js";
export { ruleCreateSchema, type RuleCreate } from "./models/rule-create.js";
export { ruleListSchema, type RuleList } from "./models/rule-list.js";
export { ruleRevisionSchema, type RuleRevision } from "./models/rule-revision.js";
export { ruleRevisionListSchema, type RuleRevisionList } from "./models/rule-revision-list.js";
export { ruleSnapshotSchema, type RuleSnapshot } from "./models/rule-snapshot.js";
export { ruleUpdateSchema, type RuleUpdate } from "./models/rule-update.js";
export { saleSchema, type Sale } from "./models/sale.js";
export { saleCreateSchema, type SaleCreate } from "./models/sale-create.js";
export { saleListSchema, type SaleList } from "./models/sale-list.js";
export { saleWithOutcomeSchema, type SaleWithOutcome } from "./models/sale-with-outcome.js";
export { scansSchema, type Scans } from "./models/scans.js";
export { searchForTheGapSchema, type SearchForTheGap } from "./models/search-for-the-gap.js";
export { seatsSchema, type Seats } from "./models/seats.js";
export { sequenceSchema, type Sequence } from "./models/sequence.js";
export { sequenceActionSchema, type SequenceAction } from "./models/sequence-action.js";
export { sequenceListSchema, type SequenceList } from "./models/sequence-list.js";
export { sequenceResumeSchema, type SequenceResume } from "./models/sequence-resume.js";
export { Severity, severitySchema } from "./models/severity.js";
export { SizeBand, sizeBandSchema } from "./models/size-band.js";
export { SizePreference, sizePreferenceSchema } from "./models/size-preference.js";
export { skippedSchema, type Skipped } from "./models/skipped.js";
export { sourceSchema, type Source } from "./models/source.js";
export { Stage, stageSchema } from "./models/stage.js";
export { StageFinderStageChange, stageFinderStageChangeSchema } from "./models/stage-finder-stage-change.js";
export { State, stateSchema } from "./models/state.js";
export { StateFinderSearch, stateFinderSearchSchema } from "./models/state-finder-search.js";
export { statsSchema, type Stats } from "./models/stats.js";
export {
  statsAffiliaterailComGroupsApiSchema,
  type StatsAffiliaterailComGroupsApi,
} from "./models/stats-affiliaterail-com-groups-api.js";
export {
  statsAffiliaterailComLinksApiSchema,
  type StatsAffiliaterailComLinksApi,
} from "./models/stats-affiliaterail-com-links-api.js";
export {
  statsAffiliaterailComMessagingApiSchema,
  type StatsAffiliaterailComMessagingApi,
} from "./models/stats-affiliaterail-com-messaging-api.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAffiliaterailComCommissionRulesApi,
  statusAffiliaterailComCommissionRulesApiSchema,
} from "./models/status-affiliaterail-com-commission-rules-api.js";
export {
  StatusAffiliaterailComCommissionsApi,
  statusAffiliaterailComCommissionsApiSchema,
} from "./models/status-affiliaterail-com-commissions-api.js";
export {
  StatusAffiliaterailComCustomersApi,
  statusAffiliaterailComCustomersApiSchema,
} from "./models/status-affiliaterail-com-customers-api.js";
export {
  StatusAffiliaterailComMessagingApi,
  statusAffiliaterailComMessagingApiSchema,
} from "./models/status-affiliaterail-com-messaging-api.js";
export {
  StatusAffiliaterailComPartnersApi,
  statusAffiliaterailComPartnersApiSchema,
} from "./models/status-affiliaterail-com-partners-api.js";
export {
  StatusAffiliaterailComPayoutBatchesApi,
  statusAffiliaterailComPayoutBatchesApiSchema,
} from "./models/status-affiliaterail-com-payout-batches-api.js";
export {
  StatusAffiliaterailComPayoutsApi,
  statusAffiliaterailComPayoutsApiSchema,
} from "./models/status-affiliaterail-com-payouts-api.js";
export {
  StatusAffiliaterailComRecruitAffiliatesWebhooksApi,
  statusAffiliaterailComRecruitAffiliatesWebhooksApiSchema,
} from "./models/status-affiliaterail-com-recruit-affiliates-webhooks-api.js";
export {
  StatusAffiliaterailComRecruitAffiliatesAiApi,
  statusAffiliaterailComRecruitAffiliatesAiApiSchema,
} from "./models/status-affiliaterail-com-recruit-affiliates-ai-api.js";
export {
  StatusAffiliaterailComReferralsApi,
  statusAffiliaterailComReferralsApiSchema,
} from "./models/status-affiliaterail-com-referrals-api.js";
export {
  StatusAffiliaterailComRiskApi,
  statusAffiliaterailComRiskApiSchema,
} from "./models/status-affiliaterail-com-risk-api.js";
export {
  StatusAffiliaterailComTaxFormsApi,
  statusAffiliaterailComTaxFormsApiSchema,
} from "./models/status-affiliaterail-com-tax-forms-api.js";
export { StatusCustomerUpdate, statusCustomerUpdateSchema } from "./models/status-customer-update.js";
export { StatusOpen, statusOpenSchema } from "./models/status-open.js";
export { StatusPartnerCreate, statusPartnerCreateSchema } from "./models/status-partner-create.js";
export { StatusPending, statusPendingSchema } from "./models/status-pending.js";
export { StatusRefunded, statusRefundedSchema } from "./models/status-refunded.js";
export { StatusSequence, statusSequenceSchema } from "./models/status-sequence.js";
export { Strictness, strictnessSchema } from "./models/strictness.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { tagCreateSchema, type TagCreate } from "./models/tag-create.js";
export { tagListSchema, type TagList } from "./models/tag-list.js";
export { tagUpdateSchema, type TagUpdate } from "./models/tag-update.js";
export { taxFormStatusSchema, type TaxFormStatus } from "./models/tax-form-status.js";
export { taxFormStatusListSchema, type TaxFormStatusList } from "./models/tax-form-status-list.js";
export { Term, termSchema } from "./models/term.js";
export { tierSchema, type Tier } from "./models/tier.js";
export { TrackedBy, trackedBySchema } from "./models/tracked-by.js";
export { Trigger, triggerSchema } from "./models/trigger.js";
export {
  TriggerAffiliaterailComMessagingApi,
  triggerAffiliaterailComMessagingApiSchema,
} from "./models/trigger-affiliaterail-com-messaging-api.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAffiliaterailComTaxFormsApi,
  typeAffiliaterailComTaxFormsApiSchema,
} from "./models/type-affiliaterail-com-tax-forms-api.js";
export { TypeError, typeErrorSchema } from "./models/type-error.js";
export { TypeFinderDealRate, typeFinderDealRateSchema } from "./models/type-finder-deal-rate.js";
export { TypeFinderSearch, typeFinderSearchSchema } from "./models/type-finder-search.js";
export { TypeFinderSearchCreate, typeFinderSearchCreateSchema } from "./models/type-finder-search-create.js";
export { understoodSchema, type Understood } from "./models/understood.js";
export { v1Partners409ErrorSchema, type V1Partners409Error } from "./models/v1-partners409-error.js";
export {
  v1Partners409ErrorPostV1PartnersSchema,
  type V1Partners409ErrorPostV1Partners,
} from "./models/v1-partners409-error-post-v1-partners.js";
export { v1PartnersSsoRequestSchema, type V1PartnersSsoRequest } from "./models/v1-partners-sso-request.js";
export { v1SalesRefundRequestSchema, type V1SalesRefundRequest } from "./models/v1-sales-refund-request.js";
export {
  v1WebhookDeliveriesReplayResponseSchema,
  type V1WebhookDeliveriesReplayResponse,
} from "./models/v1-webhook-deliveries-replay-response.js";
export {
  v1WebhookEndpointsDeliveriesResponseSchema,
  type V1WebhookEndpointsDeliveriesResponse,
} from "./models/v1-webhook-endpoints-deliveries-response.js";
export {
  v1WebhookEndpointsPingRequestSchema,
  type V1WebhookEndpointsPingRequest,
} from "./models/v1-webhook-endpoints-ping-request.js";
export {
  v1WebhookEndpointsPingResponseSchema,
  type V1WebhookEndpointsPingResponse,
} from "./models/v1-webhook-endpoints-ping-response.js";
export {
  v1WebhookEventsResponseSchema,
  type V1WebhookEventsResponse,
} from "./models/v1-webhook-events-response.js";
export { Verdict, verdictSchema } from "./models/verdict.js";
export { Verification, verificationSchema } from "./models/verification.js";
export { webhookEndpointSchema, type WebhookEndpoint } from "./models/webhook-endpoint.js";
export { webhookEndpointCreateSchema, type WebhookEndpointCreate } from "./models/webhook-endpoint-create.js";
export { webhookEndpointListSchema, type WebhookEndpointList } from "./models/webhook-endpoint-list.js";
export { webhookEndpointUpdateSchema, type WebhookEndpointUpdate } from "./models/webhook-endpoint-update.js";
export { writeWarningSchema, type WriteWarning } from "./models/write-warning.js";
export { Compare, compareSchema } from "./models/compare.js";
export { expandSchema, type Expand } from "./models/unions/expand.js";
export { Filter, filterSchema } from "./models/filter.js";
export { Granularity, granularitySchema } from "./models/granularity.js";
export { HasEmail, hasEmailSchema } from "./models/has-email.js";
export { includeSchema, type Include } from "./models/unions/include.js";
export {
  includeGetV1ProgramsByIdSchema,
  type IncludeGetV1ProgramsById,
} from "./models/unions/include-get-v1-programs-by-id.js";
export { Refunded, refundedSchema } from "./models/refunded.js";
export { Sort, sortSchema } from "./models/sort.js";
export { StageGetV1FinderLanes, stageGetV1FinderLanesSchema } from "./models/stage-get-v1-finder-lanes.js";
export {
  StatusGetV1CommissionsMaturing,
  statusGetV1CommissionsMaturingSchema,
} from "./models/status-get-v1-commissions-maturing.js";
export { View, viewSchema } from "./models/view.js";
export { ViewGetV1FinderSaved, viewGetV1FinderSavedSchema } from "./models/view-get-v1-finder-saved.js";
export { ViewGetV1FinderThreads, viewGetV1FinderThreadsSchema } from "./models/view-get-v1-finder-threads.js";

export {
  CoreError as AffiliaterailComError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
