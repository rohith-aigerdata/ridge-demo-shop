# Auth & vault design

**Actors:** `user`, `agent`, `service`. **Roles:** `admin` (all), `maintainer` (write, rotate),
`agent` (read), `viewer` (none). See `src/auth/roles.js`.

**Storage:** `db/schema.sql` (Postgres). `project_secrets` holds ciphertext, a per-secret 12-byte IV and
16-byte auth tag, and `key_version`. `secret_audit_log` is append-only (triggers block UPDATE/DELETE) and
never holds values.

**Crypto:** `src/vault.js`, AES-256-GCM, fresh random IV per encryption, AAD `project_id:name`.
The 32-byte master key is supplied at runtime (e.g. `VAULT_MASTER_KEY`, base64) and never committed.

**Rotation:** re-encrypt each row under the new key, bump `key_version`, set `rotated_at`, log `rotate`.

**Out of scope:** API routes, DB wiring, key management service integration.
