import { AccessReviewItem } from '../models/access-review';

const DAY_IN_MILLISECONDS = 86_400_000;

/**
 * Produces an ISO timestamp relative to application startup.
 */
function dateFromToday(dayOffset: number): string {
  return new Date(
    Date.now() + dayOffset * DAY_IN_MILLISECONDS,
  ).toISOString();
}

/**
 * Creates the initial review campaign without sharing mutable state
 * between repository instances.
 */
export function createAccessReviewSeed(): readonly AccessReviewItem[] {
  return [
    {
      id: 'review-1001',
      identityName: 'Maya Chen',
      identityEmail: 'maya.chen@example.test',
      department: 'Finance',
      applicationName: 'Vendor Payments',
      entitlementName: 'Payment administrator',
      risk: 'critical',
      decision: 'pending',
      dueAt: dateFromToday(-2),
      lastUsedAt: dateFromToday(-1),
    },
    {
      id: 'review-1002',
      identityName: 'Jordan Brooks',
      identityEmail: 'jordan.brooks@example.test',
      department: 'Operations',
      applicationName: 'Production Analytics',
      entitlementName: 'Workspace owner',
      risk: 'high',
      decision: 'pending',
      dueAt: dateFromToday(1),
      lastUsedAt: dateFromToday(-17),
    },
    {
      id: 'review-1003',
      identityName: 'Priya Nair',
      identityEmail: 'priya.nair@example.test',
      department: 'Engineering',
      applicationName: 'Customer Identity',
      entitlementName: 'Read-only investigator',
      risk: 'medium',
      decision: 'approved',
      dueAt: dateFromToday(4),
      lastUsedAt: dateFromToday(-3),
      reviewedAt: dateFromToday(-1),
      reviewedBy: 'Alex Morgan',
    },
    {
      id: 'review-1004',
      identityName: 'Andre Silva',
      identityEmail: 'andre.silva@example.test',
      department: 'Security',
      applicationName: 'Incident Console',
      entitlementName: 'Response commander',
      risk: 'high',
      decision: 'escalated',
      dueAt: dateFromToday(3),
      lastUsedAt: dateFromToday(-29),
      reviewedAt: dateFromToday(-2),
      reviewedBy: 'Alex Morgan',
    },
    {
      id: 'review-1005',
      identityName: 'Elena Ortiz',
      identityEmail: 'elena.ortiz@example.test',
      department: 'People Operations',
      applicationName: 'Workforce Portal',
      entitlementName: 'Profile editor',
      risk: 'low',
      decision: 'pending',
      dueAt: dateFromToday(6),
      lastUsedAt: dateFromToday(-5),
    },
    {
      id: 'review-1006',
      identityName: 'Marcus Reed',
      identityEmail: 'marcus.reed@example.test',
      department: 'Data Platform',
      applicationName: 'Enterprise Warehouse',
      entitlementName: 'Production data exporter',
      risk: 'critical',
      decision: 'revoked',
      dueAt: dateFromToday(2),
      lastUsedAt: dateFromToday(-91),
      reviewedAt: dateFromToday(-3),
      reviewedBy: 'Alex Morgan',
    },
  ];
}
