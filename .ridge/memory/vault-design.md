---
name: vault-design
description: Auth/vault design decisions (Postgres schema, AES-256-GCM, roles) and assumptions made
metadata:
  type: project
---

Vault lives in `src/vault.js` (AES-256-GCM, AAD `project_id:name`), roles in `src/auth/roles.js`, schema in `db/schema.sql` (Postgres). Not wired into `app.js`.

**Why:** the plan's open questions (Postgres, role permissions, env-var master key) were approved without changes, so these are assumptions, not client-specified facts.
**How to apply:** master key is injected at runtime, never committed; tests use random in-memory keys.
