import { DatePipe, TitleCasePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { AccessReviewRepository } from '../../data-access/access-review-repository';
import {
  AccessReviewItem,
  ResolvedReviewDecision,
  ReviewDecision,
  RiskLevel,
} from '../../models/access-review';

type RiskFilter = RiskLevel | 'all';
type DecisionFilter = ReviewDecision | 'all';

interface FilterOption<T extends string> {
  readonly label: string;
  readonly value: T;
}

interface ReviewSummary {
  readonly total: number;
  readonly pending: number;
  readonly criticalOpen: number;
  readonly overdue: number;
  readonly completionRate: number;
}

const RISK_PRIORITY: Readonly<Record<RiskLevel, number>> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

/**
 * Presents campaign health, review filters, and access decision actions.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, TitleCasePipe],
  selector: 'app-review-dashboard',
  styleUrl: './review-dashboard.scss',
  templateUrl: './review-dashboard.html',
})
export class ReviewDashboard {
  readonly #repository = inject(AccessReviewRepository);

  protected readonly reviews = this.#repository.reviews;

  protected readonly searchTerm = signal('');
  protected readonly riskFilter = signal<RiskFilter>('all');
  protected readonly decisionFilter =
    signal<DecisionFilter>('pending');

  protected readonly activityMessage = signal('');

  protected readonly riskOptions:
    readonly FilterOption<RiskFilter>[] = [
    { label: 'All risks', value: 'all' },
    { label: 'Critical', value: 'critical' },
    { label: 'High', value: 'high' },
    { label: 'Medium', value: 'medium' },
    { label: 'Low', value: 'low' },
  ];

  protected readonly decisionOptions:
    readonly FilterOption<DecisionFilter>[] = [
    { label: 'All decisions', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Revoked', value: 'revoked' },
    { label: 'Escalated', value: 'escalated' },
  ];

  // Campaign metrics derive from repository state and remain cached
  // until a dependency changes.
  protected readonly summary = computed<ReviewSummary>(() => {
    const reviews = this.reviews();
    const pending = reviews.filter(
      (review) => review.decision === 'pending',
    );

    const completed = reviews.length - pending.length;

    return {
      total: reviews.length,
      pending: pending.length,
      criticalOpen: pending.filter(
        (review) => review.risk === 'critical',
      ).length,
      overdue: pending.filter(
        (review) =>
          new Date(review.dueAt).getTime() < Date.now(),
      ).length,
      completionRate:
        reviews.length === 0
          ? 0
          : Math.round((completed / reviews.length) * 100),
    };
  });

  // Filtered rows are derived state. The repository remains the
  // authoritative collection.
  protected readonly filteredReviews = computed<
    readonly AccessReviewItem[]
  >(() => {
    const searchTerm = this.searchTerm()
      .trim()
      .toLocaleLowerCase();

    const risk = this.riskFilter();
    const decision = this.decisionFilter();

    return this.reviews()
      .filter(
        (review) => risk === 'all' || review.risk === risk,
      )
      .filter(
        (review) =>
          decision === 'all' ||
          review.decision === decision,
      )
      .filter((review) => {
        if (!searchTerm) {
          return true;
        }

        return [
          review.identityName,
          review.identityEmail,
          review.department,
          review.applicationName,
          review.entitlementName,
        ].some((value) =>
          value.toLocaleLowerCase().includes(searchTerm),
        );
      })
      .sort((left, right) => {
        const riskDifference =
          RISK_PRIORITY[left.risk] -
          RISK_PRIORITY[right.risk];

        return (
          riskDifference ||
          left.dueAt.localeCompare(right.dueAt)
        );
      });
  });

  /**
   * Updates the identity and entitlement search criterion.
   */
  protected updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  /**
   * Applies a risk option emitted by the controlled select element.
   */
  protected updateRiskFilter(value: string): void {
    const option = this.riskOptions.find(
      (candidate) => candidate.value === value,
    );

    if (option) {
      this.riskFilter.set(option.value);
    }
  }

  /**
   * Applies a decision option emitted by the controlled select element.
   */
  protected updateDecisionFilter(value: string): void {
    const option = this.decisionOptions.find(
      (candidate) => candidate.value === value,
    );

    if (option) {
      this.decisionFilter.set(option.value);
    }
  }

  /**
   * Records a decision and announces the state change to
   * assistive technology.
   */
  protected recordDecision(
    reviewId: string,
    decision: ResolvedReviewDecision,
  ): void {
    const review = this.#repository.recordDecision(
      reviewId,
      decision,
    );

    this.activityMessage.set(
      `${review.identityName}'s ${review.entitlementName} access was ${decision}.`,
    );
  }
}
