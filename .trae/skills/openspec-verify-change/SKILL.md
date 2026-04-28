---
name: openspec-verify-change
description: Validate that implementation matches an OpenSpec change. Use when the user wants to verify completeness, correctness, and coherence before archiving or after implementation.
license: MIT
compatibility: Requires openspec CLI 1.3.1 or newer.
metadata:
  author: openspec
  version: "1.0"
  generatedBy: "1.3.1"
---

Validate that implementation matches an OpenSpec change. Check completeness, correctness, and coherence before archive.

**Input**: Optionally specify a change name. If omitted, check if it can be inferred from conversation context. If vague or ambiguous you MUST prompt for available changes.

**Steps**

1. **Select the change**

   If a name is provided, use it. Otherwise:
   - Infer from conversation context if the user mentioned a change
   - Auto-select if only one active change exists
   - If ambiguous, run `openspec list --json` to get available changes and use the **AskUserQuestion tool** to let the user select

   Always announce: "Verifying change: <name>" and how to override (for example `/opsx:verify <other>`).

2. **Check status to understand the schema**

   ```bash
   openspec status --change "<name>" --json
   ```

   Parse the JSON to understand:
   - `schemaName`: the workflow being used
   - Which artifacts exist and which are still missing
   - Whether the change looks implementation-ready or obviously incomplete

3. **Get verify instructions**

   ```bash
   openspec instructions verify --change "<name>" --json
   ```

   This may return:
   - `contextFiles`: artifact ID -> array of concrete file paths to read
   - `context`: project constraints for verification
   - `rules`: project or phase-specific verification rules
   - `instruction`: dynamic guidance for the current state
   - Progress information from the change artifacts

   Treat `context` and `rules` as mandatory constraints for your verification approach, but do NOT print them verbatim as user-facing output.

4. **Read artifact context**

   Read every file path listed under `contextFiles`.

   The files vary by schema, but typically include:
   - `proposal.md`
   - `specs/`
   - `design.md`
   - `tasks.md`

   Focus especially on:
   - Task checkboxes and implementation checklist items
   - Requirements and Given/When/Then scenarios
   - Stated edge cases and error behavior
   - Design decisions that should be visible in code

5. **Inspect the implementation**

   Search the codebase for implementation evidence relevant to the change.
   Look for:
   - Code paths that satisfy each requirement
   - Tests that cover the main and boundary scenarios
   - Error handling and state transitions mentioned in specs
   - Naming, structure, and patterns described in `design.md`

   Use focused code search and file reads. Do not assume implementation exists just because a task is checked.

6. **Verify across three dimensions**

   **Completeness**
   - Are all tasks actually done in code, not just checked off?
   - Do all requirements have implementation evidence?
   - Are the key scenarios covered by code or tests?

   **Correctness**
   - Does the implementation match the spec intent?
   - Are edge cases and exception paths handled?
   - Do behavior and error states match what the artifacts describe?

   **Coherence**
   - Does the implementation reflect the design decisions?
   - Are naming and structure consistent with the design?
   - Has the implementation drifted from the artifacts in important ways?

7. **Classify findings**

   Categorize findings as:
   - `CRITICAL`: clear mismatch, missing implementation, or serious regression risk
   - `WARNING`: partial coverage, spec drift, or medium-risk inconsistency
   - `SUGGESTION`: improvement opportunity or low-risk follow-up

   Be precise. Every finding should point to specific artifacts and concrete implementation evidence or missing evidence.

8. **Report archive readiness**

   Summarize:
   - Counts by severity
   - Whether the change appears ready to archive
   - Recommended next steps

   Verification does **not** block archive automatically, but it should surface issues the user may want to fix first.

**Output**

Use a concise verification report like this:

```text
## Verification Report

**Change:** <change-name>
**Schema:** <schema-name>

COMPLETENESS
✓ <validated item>
⚠ <gap or risk>

CORRECTNESS
✓ <validated item>
⚠ <gap or risk>

COHERENCE
✓ <validated item>
⚠ <gap or risk>

SUMMARY
-----------------------------
Critical issues: <n>
Warnings: <n>
Suggestions: <n>
Ready to archive: <Yes/No/Yes with warnings>

Recommendations:
1. <next action>
2. <next action>
```

**Example**

```text
## Verification Report

**Change:** add-dark-mode
**Schema:** spec-driven

COMPLETENESS
✓ All 8 tasks in tasks.md are checked and have implementation evidence
✓ Requirements in specs have corresponding code paths
⚠ Scenario "System preference detection" has no test coverage

CORRECTNESS
✓ Implementation matches spec intent
✓ Edge cases from scenarios are handled
✓ Error states match spec definitions

COHERENCE
✓ Design decisions are reflected in code structure
✓ Naming conventions are consistent with design.md
⚠ Design mentions "CSS variables" but implementation uses Tailwind classes

SUMMARY
-----------------------------
Critical issues: 0
Warnings: 2
Suggestions: 0
Ready to archive: Yes (with warnings)

Recommendations:
1. Add test coverage for system preference detection
2. Update design.md to reflect Tailwind usage, or refactor to use CSS variables
```

**Guardrails**
- Always read artifact files before evaluating the implementation
- Follow `context` and `rules` from `openspec instructions verify` when provided
- Verify code and tests directly; do not trust task checkboxes alone
- Report findings first, then give a short overall verdict
- If artifacts are missing, incomplete, or ambiguous, say so explicitly
- If evidence is inconclusive, state that it is inconclusive instead of guessing
- Keep the report focused on behavioral gaps, implementation drift, and missing coverage

**Fluid Workflow Integration**

This skill fits the expanded workflow:

- `/opsx:new` -> `/opsx:ff` or `/opsx:continue` -> `/opsx:apply` -> `/opsx:verify` -> `/opsx:archive`
- It can also be used after partial implementation to assess progress and surface drift early
