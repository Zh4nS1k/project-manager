# GraphQL Projects API — Midterm

Strictly matches the midterm spec.

## Quickstart (Docker)
1. Copy `.env.example` to `.env` and adjust if needed.
2. Build and run:
   ```bash
   docker compose up --build
   ```
3. Seed demo data (new terminal):
   ```bash
   docker compose exec api node dist/seed.js
   ```
4. Open GraphQL: http://localhost:4000/graphql
5. Health: http://localhost:4000/health

## NPM scripts (local dev)
```bash
npm ci
npm run dev         # ts-node-dev
npm run seed        # ts-node src/seed.ts
npm test            # Jest + mongodb-memory-server
```

## Sample Queries/Mutations
See the demo section in the chat for examples.