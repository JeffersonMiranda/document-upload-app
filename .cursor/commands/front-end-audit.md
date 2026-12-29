Perform a comprehensive audit of the current
frontend codebase.

This is a strictly read-only task.
Do not create, modify or delete any files.

## Scope

- Restrict all operations to the current workspace.
- Read AGENTS.md before starting.
- Explicitly read applicable project rules.
- Use relevant installed skills.

## Delegation

Delegate the following reviews in parallel to the
existing custom subagents:

1. frontend-architect
   - Architecture and folder structure
   - Separation of concerns
   - Maintainability and scalability
   - Business logic organization
   - Data fetching architecture

2. react-reviewer
   - Component composition and reusability
   - State management
   - React hooks and effects
   - Rendering performance
   - TypeScript best practices

3. ui-ux-reviewer
   - Responsive design
   - Accessibility (WCAG 2.2 AA)
   - Visual consistency
   - User experience
   - Loading, empty, success and error states
   - Keyboard navigation

4. test-engineer
   - Existing automated tests
   - Testability
   - Missing regression tests
   - Integration testing opportunities
   - Critical user journeys and edge cases

Each subagent must work independently and stay
within its assigned responsibilities.

If a custom subagent is unavailable, report it
explicitly. Do not silently replace it with a
generic agent.

## Engineering Principles

- Consider the actual size and complexity of the app.
- Avoid overengineering and premature optimization.
- Avoid unnecessary dependencies and abstractions.
- Preserve existing business requirements.
- Distinguish confirmed issues from potential risks.
- Support findings with concrete evidence.
- Do not assume that every skill recommendation
  is appropriate for this project.

## Final Report

Wait for all subagents to finish before consolidating
their findings.

### 1. Executive Summary

Summarize the current state of the frontend.

### 2. Strengths

Identify implementations and architectural decisions
worth preserving.

### 3. Findings

For each finding, include:

- Unique ID
- Category
- Priority
- File and line number
- Problem
- Practical impact
- Recommended solution
- Estimated effort (S, M, L)

Priority levels:

- P0: Critical functionality or usability issues
- P1: Significant engineering or UX improvements
- P2: Optional improvements

### 4. Conflicting Recommendations

Identify overlapping or conflicting recommendations.
Explain the trade-offs and recommend an approach.

### 5. Refactoring Backlog

Organize findings into small implementation tasks.
Identify dependencies and opportunities for
parallel execution.

### 6. Verification Gaps

Identify anything requiring browser-based testing,
manual verification or additional information.

Do not claim visual or runtime verification unless
actually performed.

### 7. Agent Execution Summary

For each subagent, report:

- Execution status
- Responsibilities covered
- Skills actually consulted
- Rules actually consulted
- Number of findings

Report unavailable information as unknown.
Do not invent execution metrics.

## Output Constraints

- Remove duplicate findings.
- Prioritize actionable recommendations.
- Keep the report concise and structured.
- Return the report directly in the chat.
- Do not implement any changes.
- Wait for my approval before proceeding.
