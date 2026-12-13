# Access Review Console

Access Review Console is a modern Angular application for reviewing identity entitlements, prioritizing access risk, and recording access-certification decisions.

The project demonstrates current Angular architecture through standalone components, Signals, computed state, lazy routing, strict TypeScript, accessible interaction, responsive SCSS, and automated tests.

## Current Status

Round One provides a functioning frontend vertical slice backed by an in-memory repository.

Reviewers can:

- Inspect campaign health and completion metrics
- Search by identity, email, department, application, or entitlement
- Filter reviews by risk and decision status
- Prioritize critical and overdue access
- Approve, revoke, or escalate pending access reviews
- Receive accessible status announcements after decisions
- Use the interface across desktop and smaller screen sizes

All identities, applications, and access records in this repository are fictional demonstration data.

## Technology

- Angular 22
- TypeScript 6
- Angular Signals
- Angular Router
- RxJS
- SCSS
- Vitest
- Angular ESLint
- Prettier

## Architecture

```text
src/app/
├── app.ts
├── app.html
├── app.scss
├── app.routes.ts
└── features/
    └── access-reviews/
        ├── data-access/
        │   ├── access-review-repository.ts
        │   └── access-review.seed.ts
        ├── models/
        │   └── access-review.ts
        └── pages/
            └── review-dashboard/
                ├── review-dashboard.ts
                ├── review-dashboard.html
                ├── review-dashboard.scss
                └── review-dashboard.spec.ts
```

The application is organized by business feature instead of by Angular artifact type.

The access-review repository owns the authoritative review collection and state transitions. The dashboard owns presentation state such as search criteria and filters.

Writable Signals represent application and presentation state. Computed Signals derive campaign metrics and filtered review rows without duplicating state.

## Engineering Decisions

### Standalone Angular architecture

The application uses standalone components and route-level lazy loading. This keeps feature dependencies explicit and avoids unnecessary NgModule ceremony.

### Derived state

Campaign statistics and filtered results are computed from repository state. They are not maintained as separate mutable collections that could become inconsistent.

### Centralized state transitions

Access decisions pass through the repository rather than directly mutating review objects inside the component.

### OnPush change detection

The dashboard uses `ChangeDetectionStrategy.OnPush` and Signal-based dependencies to make rendering behavior explicit.

### Accessibility

The interface includes:

- Semantic headings, forms, tables, and navigation
- Associated form labels
- Keyboard-visible focus states
- A skip-navigation link
- Accessible action labels
- A live region for decision announcements
- Responsive alternatives for narrow screens

### Testing

Tests cover:

- Application-shell creation and product identity
- Initial review data
- Repository decision transitions
- Dashboard rendering
- Search filtering
- Approval behavior and accessible announcements

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Navigate to:

```text
http://localhost:4200
```

## Quality Checks

Run the complete local verification pipeline:

```bash
npm run check
```

This executes:

1. Prettier verification
2. ESLint
3. Unit tests
4. Production build

Individual commands are also available:

```bash
npm run format
npm run format:check
npm run lint
npm run test
npm run test:ci
npm run build
```

## Planned Rounds

### Round Two: Review workflow depth

- Review detail route
- Decision justification
- Confirmation and validation
- Activity history
- More focused reusable components

### Round Three: API integration

- HTTP-backed repository
- Runtime response validation
- Loading, empty, and failure states
- Request cancellation and retry behavior
- Development mock API

### Round Four: Authentication and authorization

- Simulated identity provider
- Route protection
- Permission-based actions
- HTTP interceptors
- Authentication-expiration behavior

### Round Five: Production readiness

- End-to-end testing
- Continuous integration
- Error reporting
- Performance inspection
- Deployment configuration
