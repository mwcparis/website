# Repository-wide Copilot instructions

- Inspect the existing Astro architecture, affected code, content schemas, and
  relevant tests before making changes.
- Stay within the task's scope. Preserve existing components, design, deployment
  configuration, stable identifiers, and FR/EN behavior unless a task explicitly
  authorizes changes.
- Reuse existing FR/EN content schemas and localization conventions; avoid
  unnecessary dependencies.
- Never invent conference information or present placeholders as verified facts.
  Use authoritative sources and identify information that remains unverified.
- Implement relevant automated tests for behavior introduced or fixed. Run the
  applicable validation commands in the contributor guidance before opening a PR.
  Fix failures before declaring completion; report any unresolved failures.
- Report the actual commands and results. Never claim an unexecuted test passed.
  Explicitly identify requirements that have not been verified.
- Every PR description must include acceptance criteria and validation evidence,
  using the repository PR template. Mark each criterion PASS, FAIL, NOT RUN, or
  N/A with evidence or an explanation. Check a box only for a verified PASS.
  A successful build alone is not proof of accessibility or functional correctness.

See [contributor validation guidance](../docs/CONTRIBUTING.md).
