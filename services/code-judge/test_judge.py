import os
os.environ["JUDGE_USE_DOCKER"] = "false"

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_health() -> None:
    resp = client.get("/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert data["service"] == "learnbypnx-code-judge"


def test_python_evaluate_pass() -> None:
    resp = client.post(
        "/evaluate",
        json={
            "language": "python",
            "code": "n = int(input())\nprint(n * n)",
            "test_cases": [
                {"stdin": "4", "expected_stdout": "16"},
                {"stdin": "7", "expected_stdout": "49"},
            ],
        },
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["passed"] is True
    assert data["passed_count"] == 2
    assert data["total_count"] == 2


def test_sql_evaluate_pass() -> None:
    resp = client.post(
        "/evaluate",
        json={
            "language": "sql",
            "code": "SELECT name, score FROM learners WHERE score >= 90 ORDER BY id;",
            "test_cases": [
                {"stdin": "", "expected_stdout": "Aarav|92\nKarthik|95"}
            ],
        },
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["passed"] is True
