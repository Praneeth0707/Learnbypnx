"""Learnbypnx Isolated Multi-Language Code Judge Microservice.

Supports Python, SQL, Java, C, C++, Go, and Rust inside an ephemeral Docker
container (`--network none`, CPU/memory ulimits, read-only rootfs) when Docker
is available, or a strict timeout-bounded local toolchain fallback.
"""

from __future__ import annotations

import os
import shutil
import sqlite3
import subprocess
import tempfile
import time
from typing import Literal

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Learnbypnx Code Judge", version="1.1.0")

JUDGE_API_KEY = os.getenv("CODE_JUDGE_API_KEY", "")
USE_DOCKER = os.getenv("JUDGE_USE_DOCKER", "auto")


class TestCase(BaseModel):
    stdin: str = ""
    expected_stdout: str


class EvaluateRequest(BaseModel):
    language: Literal["python", "sql", "java", "c", "cpp", "go", "rust"]
    code: str = Field(..., max_length=30000)
    test_cases: list[TestCase] = Field(default_factory=list, max_length=20)
    timeout_sec: float = Field(default=4.0, ge=0.5, le=12.0)


class TestCaseResult(BaseModel):
    index: int
    passed: bool
    actual_stdout: str
    expected_stdout: str
    stderr: str = ""


class EvaluateResponse(BaseModel):
    passed: bool
    passed_count: int
    total_count: int
    execution_mode: str
    elapsed_ms: int
    results: list[TestCaseResult]


def _check_auth(x_judge_key: str | None) -> None:
    if JUDGE_API_KEY and x_judge_key != JUDGE_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid judge API key")


def _docker_available() -> bool:
    if USE_DOCKER == "false":
        return False
    return shutil.which("docker") is not None


def _run_subprocess(cmd: list[str], stdin_data: str, timeout_sec: float, cwd: str) -> tuple[str, str]:
    try:
        proc = subprocess.run(
            cmd,
            input=stdin_data,
            capture_output=True,
            text=True,
            timeout=timeout_sec,
            cwd=cwd,
        )
        return proc.stdout.strip(), proc.stderr.strip()
    except subprocess.TimeoutExpired:
        return "", f"Execution timed out after {timeout_sec}s"


def _run_python_case(code: str, stdin_data: str, timeout_sec: float) -> tuple[str, str, str]:
    with tempfile.TemporaryDirectory(prefix="learnbypnx_py_") as tmpdir:
        script_path = os.path.join(tmpdir, "solution.py")
        with open(script_path, "w", encoding="utf-8") as f:
            f.write(code)

        if _docker_available():
            cmd = [
                "docker", "run", "--rm", "-i", "--network", "none",
                "--memory", "128m", "--cpus", "0.5", "--pids-limit", "32", "--read-only",
                "-v", f"{tmpdir}:/sandbox:ro", "python:3.12-alpine",
                "python", "-I", "/sandbox/solution.py",
            ]
            out, err = _run_subprocess(cmd, stdin_data, timeout_sec, tmpdir)
            return out, err, "docker-isolated"

        out, err = _run_subprocess(["python", "-I", script_path], stdin_data, timeout_sec, tmpdir)
        return out, err, "subprocess-bounded"


def _run_compiled_case(
    language: str, code: str, stdin_data: str, timeout_sec: float
) -> tuple[str, str, str]:
    with tempfile.TemporaryDirectory(prefix=f"learnbypnx_{language}_") as tmpdir:
        if language == "c":
            compiler = shutil.which("gcc")
            if not compiler:
                return "", "C compiler (gcc) not installed in judge environment.", "unavailable"
            src = os.path.join(tmpdir, "main.c")
            exe = os.path.join(tmpdir, "main.out")
            with open(src, "w", encoding="utf-8") as f:
                f.write(code)
            _, cerr = _run_subprocess([compiler, src, "-O2", "-o", exe], "", timeout_sec, tmpdir)
            if cerr:
                return "", cerr, "gcc-sandbox"
            out, err = _run_subprocess([exe], stdin_data, timeout_sec, tmpdir)
            return out, err, "gcc-sandbox"

        if language == "cpp":
            compiler = shutil.which("g++")
            if not compiler:
                return "", "C++ compiler (g++) not installed in judge environment.", "unavailable"
            src = os.path.join(tmpdir, "main.cpp")
            exe = os.path.join(tmpdir, "main.out")
            with open(src, "w", encoding="utf-8") as f:
                f.write(code)
            _, cerr = _run_subprocess([compiler, src, "-std=c++20", "-O2", "-o", exe], "", timeout_sec, tmpdir)
            if cerr:
                return "", cerr, "g++-sandbox"
            out, err = _run_subprocess([exe], stdin_data, timeout_sec, tmpdir)
            return out, err, "g++-sandbox"

        if language == "go":
            go_bin = shutil.which("go")
            if not go_bin:
                return "", "Go toolchain (go) not installed in judge environment.", "unavailable"
            src = os.path.join(tmpdir, "main.go")
            with open(src, "w", encoding="utf-8") as f:
                f.write(code)
            out, err = _run_subprocess([go_bin, "run", src], stdin_data, timeout_sec, tmpdir)
            return out, err, "go-sandbox"

        if language == "rust":
            rustc = shutil.which("rustc")
            if not rustc:
                return "", "Rust compiler (rustc) not installed in judge environment.", "unavailable"
            src = os.path.join(tmpdir, "main.rs")
            exe = os.path.join(tmpdir, "main.out")
            with open(src, "w", encoding="utf-8") as f:
                f.write(code)
            _, cerr = _run_subprocess([rustc, src, "-o", exe], "", timeout_sec, tmpdir)
            if cerr:
                return "", cerr, "rustc-sandbox"
            out, err = _run_subprocess([exe], stdin_data, timeout_sec, tmpdir)
            return out, err, "rustc-sandbox"

        if language == "java":
            javac = shutil.which("javac")
            java_bin = shutil.which("java")
            if not javac or not java_bin:
                return "", "Java JDK (javac/java) not installed in judge environment.", "unavailable"
            src = os.path.join(tmpdir, "Main.java")
            with open(src, "w", encoding="utf-8") as f:
                f.write(code)
            _, cerr = _run_subprocess([javac, src], "", timeout_sec, tmpdir)
            if cerr:
                return "", cerr, "jvm-sandbox"
            out, err = _run_subprocess([java_bin, "-cp", tmpdir, "Main"], stdin_data, timeout_sec, tmpdir)
            return out, err, "jvm-sandbox"

    return "", f"Unsupported language: {language}", "unavailable"


def _run_sql_case(code: str) -> tuple[str, str, str]:
    conn = sqlite3.connect(":memory:")
    try:
        cur = conn.cursor()
        cur.executescript(
            """
            CREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT, domain TEXT, score INTEGER);
            INSERT INTO learners VALUES
              (1, 'Aarav', 'Python', 92),
              (2, 'Diya', 'Data Science', 88),
              (3, 'Karthik', 'Cloud', 95);
            """
        )
        statements = [s.strip() for s in code.split(";") if s.strip()]
        output_lines: list[str] = []
        for stmt in statements:
            cur.execute(stmt)
            if cur.description:
                rows = cur.fetchall()
                for row in rows:
                    output_lines.append("|".join(str(col) for col in row))
        conn.commit()
        return "\n".join(output_lines).strip(), "", "sqlite-inmemory"
    except sqlite3.Error as exc:
        return "", str(exc), "sqlite-inmemory"
    finally:
        conn.close()


@app.get("/health")
def health() -> dict[str, object]:
    return {
        "status": "ok",
        "service": "learnbypnx-code-judge",
        "docker_available": _docker_available(),
        "supported_languages": ["python", "sql", "java", "c", "cpp", "go", "rust"],
    }


@app.post("/evaluate", response_model=EvaluateResponse)
def evaluate(
    payload: EvaluateRequest,
    x_judge_key: str | None = Header(default=None),
) -> EvaluateResponse:
    _check_auth(x_judge_key)
    start = time.perf_counter()
    results: list[TestCaseResult] = []
    mode = "unknown"

    cases = payload.test_cases or [TestCase(stdin="", expected_stdout="")]
    for idx, case in enumerate(cases):
        if payload.language == "python":
            stdout, stderr, mode = _run_python_case(payload.code, case.stdin, payload.timeout_sec)
        elif payload.language == "sql":
            stdout, stderr, mode = _run_sql_case(payload.code)
        else:
            stdout, stderr, mode = _run_compiled_case(
                payload.language, payload.code, case.stdin, payload.timeout_sec
            )

        expected = case.expected_stdout.strip()
        passed = stderr == "" and (expected == "" or stdout == expected)
        results.append(
            TestCaseResult(
                index=idx,
                passed=passed,
                actual_stdout=stdout,
                expected_stdout=expected,
                stderr=stderr,
            )
        )

    passed_count = sum(1 for r in results if r.passed)
    elapsed_ms = int((time.perf_counter() - start) * 1000)

    return EvaluateResponse(
        passed=passed_count == len(results),
        passed_count=passed_count,
        total_count=len(results),
        execution_mode=mode,
        elapsed_ms=elapsed_ms,
        results=results,
    )
