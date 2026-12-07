# Learnbypnx Code Judge Microservice

Isolated FastAPI service for evaluating graded Python and SQL submissions.

## Security Model
- Runs untrusted user code outside the Next.js server.
- Uses ephemeral Docker containers (`--network none --memory 128m --cpus 0.5 --pids-limit 32 --read-only`) when Docker is available.
- Falls back to timeout-bounded isolated Python subprocesses (`python -I`) in local development.

## Local Run
```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8080
```

## Run Tests
```bash
pip install -r requirements.txt pytest httpx
pytest -v
```
