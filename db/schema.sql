-- Postgres. Secrets are stored encrypted only (AES-256-GCM); there is no plaintext column.
CREATE TABLE project_secrets (
  id          UUID PRIMARY KEY,
  project_id  UUID NOT NULL,
  name        TEXT NOT NULL,
  ciphertext  BYTEA NOT NULL,
  iv          BYTEA NOT NULL CHECK (octet_length(iv) = 12),
  auth_tag    BYTEA NOT NULL CHECK (octet_length(auth_tag) = 16),
  key_version INTEGER NOT NULL DEFAULT 1,
  created_by  UUID NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  rotated_at  TIMESTAMPTZ,
  UNIQUE (project_id, name)
);

-- Append-only; never stores secret values.
CREATE TABLE secret_audit_log (
  id         BIGSERIAL PRIMARY KEY,
  secret_id  UUID NOT NULL,
  actor_id   UUID NOT NULL,
  actor_role TEXT NOT NULL CHECK (actor_role IN ('admin','maintainer','agent','viewer')),
  action     TEXT NOT NULL CHECK (action IN ('create','read','rotate','delete','denied')),
  at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip         INET
);

CREATE FUNCTION secret_audit_log_immutable() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'secret_audit_log is append-only'; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER secret_audit_log_no_update BEFORE UPDATE ON secret_audit_log
  FOR EACH ROW EXECUTE FUNCTION secret_audit_log_immutable();
CREATE TRIGGER secret_audit_log_no_delete BEFORE DELETE ON secret_audit_log
  FOR EACH ROW EXECUTE FUNCTION secret_audit_log_immutable();
