export const RISK_LEVELS = [
  'critical',
  'high',
  'medium',
  'low',
] as const;

export const REVIEW_DECISIONS = [
  'pending',
  'approved',
  'revoked',
  'escalated',
] as const;

export type RiskLevel = (typeof RISK_LEVELS)[number];
export type ReviewDecision = (typeof REVIEW_DECISIONS)[number];

export type ResolvedReviewDecision = Exclude<
  ReviewDecision,
  'pending'
>;

/**
 * Represents one identity entitlement within an access certification campaign.
 */
export interface AccessReviewItem {
  readonly id: string;
  readonly identityName: string;
  readonly identityEmail: string;
  readonly department: string;
  readonly applicationName: string;
  readonly entitlementName: string;
  readonly risk: RiskLevel;
  readonly decision: ReviewDecision;
  readonly dueAt: string;
  readonly lastUsedAt: string;
  readonly reviewedAt?: string;
  readonly reviewedBy?: string;
}
