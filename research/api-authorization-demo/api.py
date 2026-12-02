"""WSGI demo. An authentication middleware must set research.actor."""
import json
import re

ROLE_ACTIONS = {
    "viewer": {"GET"},
    "editor": {"GET", "PATCH"},
    "admin": {"GET", "PATCH", "DELETE"},
}


def create_app(db):
    def app(environ, start_response):
        actor = environ.get("research.actor")
        method = environ["REQUEST_METHOD"]
        route = re.fullmatch(r"/projects/([0-9]+)", environ["PATH_INFO"])

        def respond(status, payload):
            body = json.dumps(payload).encode()
            start_response(status, [
                ("Content-Type", "application/json"),
                ("Content-Length", str(len(body))),
            ])
            return [body]

        if not actor:
            return respond("401 Unauthorized", {"error": "authentication required"})
        if not route:
            return respond("404 Not Found", {"error": "project not found"})
        if method not in {"GET", "PATCH", "DELETE"}:
            return respond("405 Method Not Allowed", {"error": "unsupported method"})

        project_id = route[1]
        with db:
            project = db.execute(
                """SELECT p.id, p.name, p.archived, m.role
                   FROM projects AS p
                   JOIN memberships AS m ON m.organization_id = p.organization_id
                   WHERE p.id = ? AND m.actor = ?""",
                (project_id, actor),
            ).fetchone()
            if project is None:
                return respond("404 Not Found", {"error": "project not found"})
            if method not in ROLE_ACTIONS.get(project[3], ()):
                return respond("403 Forbidden", {"error": "action denied"})
            if method == "PATCH":
                try:
                    size = int(environ.get("CONTENT_LENGTH") or 0)
                    if not 0 < size <= 4096:
                        raise ValueError
                    name = json.loads(environ["wsgi.input"].read(size))["name"]
                    if not isinstance(name, str) or not name.strip():
                        raise ValueError
                except (ValueError, KeyError, TypeError):
                    return respond("400 Bad Request", {"error": "invalid project name"})
                db.execute("UPDATE projects SET name = ? WHERE id = ?", (name, project_id))
                payload = {"id": project[0], "name": name}
            elif method == "DELETE":
                db.execute("UPDATE projects SET archived = 1 WHERE id = ?", (project_id,))
                payload = {"id": project[0], "archived": True}
            else:
                payload = {"id": project[0], "name": project[1], "archived": bool(project[2])}
        return respond("200 OK", payload)

    return app
