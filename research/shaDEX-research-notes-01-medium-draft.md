# What should an API authorization test assert after a denied request?

*SHADEX Research Notes · 01*

An editor in a project-management app can rename a project. That permission sounds straightforward until you ask which organization's project the editor can rename.

I used a fictional API with two organizations to work through that question. Every request has three pieces of context: who is asking, what action they want to perform, and which organization owns the project. The API resolves membership from stored data. A role in one organization grants permissions only within that organization.

A viewer can read projects. An editor can also rename them. An admin can archive them. I turned those rules into a 12-case test matrix covering all three actions and four caller types, including an admin from a different organization.

The most useful assertion comes after the response. If the API denies a rename, the test reads the stored project and checks that the original name is still there. If it denies an archive, the archived flag must stay clear. The allowed cases also verify that the intended write actually happened. Together, these checks catch both unexpected writes and implementations that deny everything.

The demo uses an in-memory SQLite database and synthetic identities. It exercises authorization at the application boundary and leaves authentication to middleware.

The [demo and tests are in the GitHub draft PR](https://github.com/Chetan-Biranje/Chetan-Biranje/pull/1).
