# Vercel deployment

The user authorized publication of the redacted research snapshot on 2026-12-02.
The Vercel project uses the GitHub repository Minikot88/PSURE-Research-Intelligence.

Run `node scripts/prepare-deployment.mjs` locally to regenerate the explicitly selected runtime tables from the original CSV files. Known Thai/English names and contact identifier patterns are redacted before compression. Private lookup files, original CSV files and local review notes are excluded from deployment. Commit the generated deployment/snapshot.json.gz with the application.

Run `node scripts/check-deployment.mjs` and `node scripts/verify-deployment.mjs` before publishing. The latter checks the actual request handler with the cloud snapshot, including APIs, private path denials, and rejection of review writes.

Vercel runs api/index.mjs on Node.js and serves public/ as static assets. Cloud mode uses the snapshot, disables private identity lookups, and provides read-only review access. It does not publish career history or project status fields; career history is consequently reported as unknown online. Local CSV mode continues to support internal presentation and local review persistence.

Existing historical tests include immutable source hash assertions. Changes to lib/data.mjs intentionally invalidate those historical hash assertions; functional checks should be assessed separately, without rewriting historical evidence.
