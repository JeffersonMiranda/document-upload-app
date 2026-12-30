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
- After edits, prefer linting and formatting changed files only. Use `npm run lint:fix` before manual lint refactors. Do not reformat generated files such as `src/types/api.d.ts`.
- Report changes, results, and checks skipped. Separate existing failures from regressions. Summarize lint and format results without pasting full tool logs.

## Subagent delegation

- Delegate only when independent analysis or isolated context adds value. Run independent reviews in parallel when useful.
- Give each reviewer a specific question and relevant paths. Request concise findings with evidence.
- The main agent owns implementation, merges duplicate findings, and resolves conflicting recommendations before editing.

## RTK and Context Efficiency

- Prefer RTK for supported Git, GitHub CLI, test, lint and build commands. Fall back to native commands when necessary.
- Preserve raw output for scripts and machine-readable data. Filter GitHub CLI responses using `--json` and `--jq`.
- Prefer targeted searches and relevant file sections. Avoid reading unchanged files repeatedly.
- Check exit codes and inspect unfiltered logs when necessary. Never repeat mutations to recover output.
- Keep reports concise and avoid reproducing entire logs.
