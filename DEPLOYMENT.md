# Vercel deployment

The user authorized publication of the redacted research snapshot on 2026-12-02.
The Vercel project uses the GitHub repository Minikot88/PSURE-Research-Intelligence.

Run `node scripts/prepare-deployment.mjs` locally to regenerate the explicitly selected runtime tables from the original CSV files. Known Thai/English names and contact identifier patterns are redacted before compression. Original private lookup files, original CSV files and local review notes are excluded from deployment. Commit the generated deployment/snapshot.json.gz with the application.

Run `node scripts/check-deployment.mjs` and `node scripts/verify-deployment.mjs` before publishing. The latter checks the actual request handler with the cloud snapshot, including APIs, private path denials, and rejection of review writes.

Vercel runs api/index.mjs on Node.js and serves public/ as static assets. Cloud mode uses the snapshot, loads the explicitly approved public English-name lookup, and provides read-only review access. It does not publish career history or project status fields; career history is consequently reported as unknown online. Local CSV mode continues to support internal presentation and local review persistence.

Existing historical tests include immutable source hash assertions. Changes to lib/data.mjs intentionally invalidate those historical hash assertions; functional checks should be assessed separately, without rewriting historical evidence.

Public English names were explicitly authorized on 2026-12-02. Run node scripts/prepare-public-names.mjs locally to export only PERSON_KEY and verified single English names. Missing, conflicting and duplicate records retain PERSON_KEY fallback. The UI keeps name display opt-in. Private affiliation files and contact information are not published.

## v0.9.2 release (2026-12-04)

The user approved the localhost:8769 Committee edition for public deployment, including resolved Thai fallback names, affiliation, and aggregate nationality/career statistics. Run node scripts/prepare-v092-deployment.mjs locally, then node scripts/verify-v092-deployment.mjs against localhost:8769. Public source IDs and exact employment dates are excluded. Demographic calculation rows contain project memberships and categories, without person keys or names; the API returns aggregate statistics only. The release keeps Committee feature flags and all12-area comparison behavior. Static files are materialized in release-public/ from the staging asset adapter.
