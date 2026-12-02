import { TestBed } from '@angular/core/testing';
import { AccessReviewRepository } from './access-review-repository';

describe('AccessReviewRepository', () => {
  let repository: AccessReviewRepository;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    repository = TestBed.inject(AccessReviewRepository);
  });

  it('exposes the initial access review campaign', () => {
    expect(repository.reviews()).toHaveLength(6);
  });

  it('records a decision without replacing unrelated entries', () => {
    const originalReviews = repository.reviews();
    const target = originalReviews[0];
    const unrelated = originalReviews[1];

    const updated = repository.recordDecision(
      target.id,
      'approved',
    );

    expect(updated.decision).toBe('approved');
    expect(updated.reviewedAt).toBeDefined();

    // Immutable collection updates preserve object identity for
    // entries that did not change.
    expect(repository.reviews()[1]).toBe(unrelated);
  });

  it('rejects decisions for unknown review identifiers', () => {
    expect(() =>
      repository.recordDecision('missing-review', 'revoked'),
    ).toThrowError(
      'Access review not found: missing-review',
    );
  });
});
