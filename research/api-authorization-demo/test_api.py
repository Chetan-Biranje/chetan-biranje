import io
import sqlite3
import unittest
from wsgiref.util import setup_testing_defaults
from wsgiref.validate import validator

from api import create_app


class AuthorizationTests(unittest.TestCase):
    def request(self, db, actor, method, path="/projects/1", body=b'{"name":"Updated"}'):
        environ = {}
        setup_testing_defaults(environ)
        environ.update(
            REQUEST_METHOD=method,
            QUERY_STRING="",
            PATH_INFO=path,
            CONTENT_LENGTH=str(len(body)),
            **{"wsgi.input": io.BytesIO(body), "research.actor": actor},
        )
        result = []
        response = validator(create_app(db))(environ, lambda status, headers: result.append(status))
        try:
            list(response)
        finally:
            response.close()
        return int(result[0].split()[0])

    def database(self):
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.executescript("""
            CREATE TABLE projects (
                id INTEGER PRIMARY KEY, organization_id INTEGER NOT NULL,
                name TEXT NOT NULL, archived INTEGER NOT NULL DEFAULT 0
            );
            CREATE TABLE memberships (
                organization_id INTEGER NOT NULL, actor TEXT NOT NULL,
                role TEXT NOT NULL, PRIMARY KEY (organization_id, actor)
            );
            INSERT INTO projects (id, organization_id, name) VALUES (1, 10, 'Original');
            INSERT INTO memberships VALUES
                (10, 'viewer', 'viewer'), (10, 'editor', 'editor'),
                (10, 'admin', 'admin'), (20, 'outsider', 'admin');
        """)
        return db

    def test_permission_matrix_and_persisted_state(self):
        expected = {
            "viewer": (200, 403, 403),
            "editor": (200, 200, 403),
            "admin": (200, 200, 200),
            "outsider": (404, 404, 404),
        }
        for actor, statuses in expected.items():
            for method, status in zip(("GET", "PATCH", "DELETE"), statuses):
                with self.subTest(actor=actor, method=method):
                    db = self.database()
                    self.assertEqual(self.request(db, actor, method), status)
                    name, archived = db.execute(
                        "SELECT name, archived FROM projects WHERE id = 1"
                    ).fetchone()
                    self.assertEqual(name, "Updated" if method == "PATCH" and status == 200 else "Original")
                    self.assertEqual(archived, int(method == "DELETE" and status == 200))

    def test_request_requires_authenticated_actor(self):
        self.assertEqual(self.request(self.database(), "", "GET"), 401)

    def test_invalid_update_keeps_project_unchanged(self):
        db = self.database()
        self.assertEqual(self.request(db, "editor", "PATCH", body=b'{"name":""}'), 400)
        self.assertEqual(db.execute("SELECT name FROM projects").fetchone(), ("Original",))


if __name__ == "__main__":
    unittest.main()
