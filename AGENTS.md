# Document Uploader — Frontend

This React app uses Vite and TypeScript. Users select documents, review their selection, upload files, and browse uploaded documents.

## Language

- Write all repository content in English, including file names, identifiers, comments, test descriptions, fixtures, UI copy, error messages, documentation, and agent instructions.
- Preserve external API contracts, user-provided content, and translations.

## Before editing

- Check package.json, available scripts, local rules, and the files involved in the requested flow. Follow existing project conventions.
- Keep audits and reviews read-only. For each finding, cite the relevant file, explain the impact, and describe how to reproduce or verify it.
- Identify the expected behavior and how to test it. Preserve behavior during refactors. Reproduce bugs before fixing them.
- Keep changes focused. Discuss new dependencies, API contract changes, and unrelated behavior changes before implementing them.

## Components and state

- Keep state close to its consumers. Derive values such as file counts and submit button availability during rendering.
- Keep local selections separate from uploaded documents. If the project uses TanStack Query, keep remote data in its cache and avoid copying it into local state.
- Handle user actions in event handlers. Use effects to synchronize with external systems. Revoke object URLs when they are no longer needed.
- Extract components around clear responsibilities and hooks when interaction logic warrants it. Avoid abstractions for hypothetical use cases.
- Preserve upload, validation, cancellation, and error handling behavior. Distinguish clearing a selection from aborting an active request.

## Interface

- Reuse existing styles and components. Check narrow and wide layouts, long file names, multiple selections where supported, and empty, loading, success, and error states.
- Provide a file picker that works with a keyboard and touch. Keep drag and drop optional.
- Use semantic HTML, clear labels, and visible focus. Make the target file clear for each action. After removal, move focus to a useful control if the focused element disappears.
- Associate errors with the relevant field. Announce important status changes and provide cues beyond color.

## Testing and delivery

- Use Vitest for logic, React Testing Library and user-event for interactions, and MSW for network requests. Reuse the existing test setup. Leave Playwright out of this phase.
- Query elements by role and accessible name or label. Assert observable outcomes. Match mocks to actual endpoints and payloads.
- Cover the main flow and relevant failures. Isolate scenario-specific mocks.
- Run affected tests and applicable type checks, lint, and build scripts. For visual changes, check the UI in a real browser at 320 px, at desktop width, and at 200% zoom. jsdom cannot verify layout.
- Report changes, commands, results, and any checks left undone. Distinguish existing failures from regressions.
