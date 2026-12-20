# Pull request validation

## Local checks

Use Node.js 24 and npm, as in the deployment workflow. From the repository root,
run:

```sh
npm ci
npm run check
npm run validate:content
npm run test:content
npm run test:repository
npm run build
npm run test:i18n
```

`check` runs Astro and TypeScript diagnostics. `validate:content` validates the
implemented entity schemas and cross-collection relationships, including
cross-locale consistency; `test:content` tests these validators. The production
build also runs content relationship validation and Astro's content collection
validation. `test:repository` checks repository metadata handling.
`test:i18n` builds again and tests generated localized routes and language
switching. Run additional task-specific checks and document manual verification
where automation does not cover a requirement.

The **PR validation** workflow runs these same commands on pull requests
targeting `main` and on manual dispatch. The existing GitHub Pages deployment
workflow remains separate. These checks do not prove accessibility, visual
correctness, the truth of conference information, or all functional behavior.
Reviewers should request relevant manual evidence or additional tests.

## PR evidence and review

Complete the pull request template, including task-specific acceptance criteria.
For each criterion record:

- **PASS**: verified, with the command, result, or other concrete evidence.
- **FAIL**: a validation was executed and failed; include the result and impact.
- **NOT RUN**: validation was not executed; explain why and identify the gap.
- **N/A**: not applicable; explain why.

Check a box only for a verified PASS. Copilot and other contributors must report
the commands actually run and their actual results, never imply that an unrun
check passed, and explicitly identify unverified requirements. Include relevant
screenshots for visual changes, known limitations, and reviewer notes.

Reviewers should inspect the evidence against each criterion, confirm that N/A
is justified, investigate failures and missing checks, and verify that the
change meets the task's scope. A passing build is not sufficient evidence for
accessibility or functional correctness. Do not approve unverified requirements
as if they were proven.

## Require the status check

After the workflow is on `main` and has run for a PR targeting `main`, a
repository administrator can protect `main` using either:

1. **Settings → Branches → Branch protection rules**: add or edit the rule for
   `main`, require status checks to pass before merging, and select the
   **Validate** check from the **PR validation** workflow.
2. **Settings → Rules → Rulesets**: create or edit an active branch ruleset
   targeting `main`, enable required status checks, and add the same check.

Select the check as displayed by GitHub (it may be qualified by the workflow
name), save the rule, and confirm on a subsequent PR that it is required and
blocks merging when failing. A workflow alone does not enforce branch protection;
administrators must configure it. These settings require appropriate repository
permissions and are not changed by this PR.
