# Multi-tenant API authorization demo

This Python 3.12 demo uses SQLite and the standard library. It checks project ownership and role permissions at the WSGI entry point. Tests inject a synthetic authenticated actor through a trusted WSGI environment value. The demo has no login implementation or public server entry point.

Run from the repository root:

```sh
python -W error -m unittest discover -s research/api-authorization-demo -v
```

The tests cover all 12 role/action combinations, persisted state, missing authentication, and invalid input. See the [research note](../multi-tenant-api-authorization-review.md).
