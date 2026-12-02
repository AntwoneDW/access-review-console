import { Injectable, signal } from '@angular/core';
import {
  AccessReviewItem,
  ResolvedReviewDecision,
} from '../models/access-review';
import { createAccessReviewSeed } from './access-review.seed';

/**
 * Owns the current review collection and the state transitions
 * supported by the access-review workflow.
 */
@Injectable({ providedIn: 'root' })
export class AccessReviewRepository {
  // Writable state remains private so all mutations pass through
  // an explicit domain operation.
  readonly #reviews = signal<readonly AccessReviewItem[]>(
    createAccessReviewSeed(),
  );

  readonly reviews = this.#reviews.asReadonly();

  /**
   * Records a reviewer decision and returns the resulting review value.
   */
  recordDecision(
    reviewId: string,
    decision: ResolvedReviewDecision,
  ): AccessReviewItem {
    const current = this.#reviews().find(
      (review) => review.id === reviewId,
    );

    if (!current) {
      throw new Error(`Access review not found: ${reviewId}`);
    }

    const updated: AccessReviewItem = {
      ...current,
      decision,
      reviewedAt: new Date().toISOString(),
      reviewedBy: 'Current reviewer',
    };

    this.#reviews.update((reviews) =>
      reviews.map((review) =>
        review.id === reviewId ? updated : review,
      ),
    );

    return updated;
  }
}
