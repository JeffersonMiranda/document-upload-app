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

## Subagent delegation

- Delegate only when independent analysis or isolated context adds value. Run independent reviews in parallel when useful.
- Give each reviewer a specific question and relevant paths. Request concise findings with evidence.
- The main agent owns implementation, merges duplicate findings, and resolves conflicting recommendations before editing.

## RTK and context efficiency

- If the RTK hook is active, run commands normally. Otherwise, use RTK when installed for supported, verbose commands such as `rtk git diff --stat` and `rtk test npm run test:run`. Fall back to native commands when unavailable.
- Preserve raw output for scripts and machine-readable data. Filter GitHub CLI responses with `--json` and `--jq`.
- Start with targeted searches and relevant file sections. Reuse unchanged context. Expand when evidence is incomplete.
- Check exit codes. If a summary hides a failure, inspect the full log or rerun only the failing check unfiltered. Never repeat a mutation just to recover output.
- Report outcomes and relevant errors instead of pasting logs. Use `rtk gain` only when measuring estimated command-output savings.
