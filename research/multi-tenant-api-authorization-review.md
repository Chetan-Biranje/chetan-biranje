# Reviewing authorization in multi-tenant APIs

This is a defensive review guide for a fictional project-management API. The policy and examples are illustrative. No live system was tested.

## Define the policy

The API stores projects under organizations. Every authorization decision uses the authenticated actor, the requested action, and the organization that owns the stored project.

| Action | Organization viewer | Organization editor | Organization admin | User outside the organization |
| --- | --- | --- | --- | --- |
| Read a project | Allow | Allow | Allow | Deny |
| Update a project | Deny | Allow | Allow | Deny |
| Archive a project | Deny | Deny | Allow | Deny |

An application that supports per-project permissions must also check project membership where its policy requires it.

## Review server-side enforcement

- Derive the actor from the verified session. Resolve organization membership on the server.
- Scope project reads and writes to the authorized organization. Apply the same policy to nested resources, exports, and background jobs.
- Check permission for the specific action before side effects such as writes, notifications, or audit events marking a successful change.
- Return a consistent denial response. For this example, use `404` for objects outside the caller's organization and `403` for a prohibited action on a visible object.
- Record authorization denials with a request ID and policy reason. Keep credentials and request bodies out of security logs.

## Verify the policy in CI

Build fixtures for two organizations and the roles in the table. Assert every table cell against the server's authorization layer. For denied updates and archives, also assert that stored state remains unchanged. Keep at least one allowed case per action so the suite catches accidental blanket denials. Add coverage for collection filters, empty results, and any asynchronous execution path that applies the policy separately.

The review is complete when the policy is documented, the implementation enforces it at each entry point, and CI verifies both allowed and denied cases.
