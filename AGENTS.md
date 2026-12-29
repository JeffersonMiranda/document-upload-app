# Document Uploader — Frontend

React, Vite, and TypeScript. Users select, review, upload, and browse documents.

Write repository content in English. Preserve API contracts, user content, and translations.

## Upload behavior

- Keep pending files separate from uploaded documents. Clearing a selection and aborting an upload are separate actions.
- Support keyboard and touch without drag and drop. Keep focus usable after file removal and announce upload failures.

## Workflow

- Keep audits and reviews read-only. Report the file, impact, and verification steps for each finding.
- Preserve behavior during refactors. Reproduce bugs before fixing them. Discuss new dependencies and API changes first.
- Run affected tests and relevant type, lint, and build checks. For layout changes, verify long filenames at 320 px, desktop width, and 200% zoom in a browser.
- Report changes, results, and checks skipped. Separate existing failures from regressions.

## Subagent Delegation

- Delegate specialized tasks when they benefit from
  independent analysis or isolated context.
- Run independent reviews in parallel when appropriate.
- Keep implementation under the main agent's control.
- Avoid delegating trivial tasks.
- Consolidate findings and remove duplicate recommendations.
- Resolve conflicting recommendations before implementation.
- Avoid unnecessary context sharing between agents.
