# Bug bounty report template

- **Title** — Summarize the affected control and observed outcome in one sentence.
- **Scope** — Identify the authorized asset, environment, date, and program scope reference.
- **Summary** — Describe the expected security rule and the observed behavior.
- **Impact** — State who is affected, any prerequisites, and the consequences you verified. Label inferred impact separately.
- **Evidence** — Attach timestamps, request IDs, and redacted screenshots or logs. Keep credentials and unrelated personal data out of attachments.
- **Remediation** — Describe where to enforce the missing control and which regression assertions should accompany the fix.
- **Disclosure** — Track the submission status privately and record any approval before publishing details.

## Fictional example

A project editor is limited to their own organization. The regression test expects a cross-organization rename to return 404 and leave the project name unchanged. This example describes an expected control and makes no claim about a live service.
