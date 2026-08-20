# Recovery runbook starter

A dependency-free Node starter that turns a paused, failed, or incomplete agent run into a reconstructable runbook. It keeps the run identifier, input version, evidence location, completed work, blocker, safe next action, and rollback-or-discard path together.

## Run locally

```bash
npm run demo
npm start
```

Open `http://localhost:3000` and build a recovery record from a saved run. The API endpoint is `POST /api/recover`; a health check is available at `GET /health`.

## Deploy

Deploy on any Node 20 host with `npm start`, or use Docker:

```bash
docker build -t recovery-runbook .
docker run -p 3000:3000 recovery-runbook
```

## Contract

The result includes `run_state`, `evidence_location`, `last_completed_step`, `blocker`, `safe_next_action`, and `rollback_or_discard_path`. Unknown evidence or input version is a stop signal, not a reason to guess.
