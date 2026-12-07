// AES-256-GCM encryption for project secrets. The key is supplied by the caller
// (injected at runtime); this module never reads or stores it.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const IV_BYTES = 12;
const TAG_BYTES = 16;

function checkKey(key) {
  if (!Buffer.isBuffer(key) || key.length !== 32) throw new Error("vault key must be a 32-byte Buffer");
}

// aad: e.g. `${projectId}:${name}`, binds the ciphertext to one secret.
export function encryptSecret(key, plaintext, aad) {
  checkKey(key);
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv("aes-256-gcm", key, iv, { authTagLength: TAG_BYTES });
  cipher.setAAD(Buffer.from(String(aad)));
  const ciphertext = Buffer.concat([cipher.update(String(plaintext), "utf8"), cipher.final()]);
  return { ciphertext, iv, authTag: cipher.getAuthTag() };
}

export function decryptSecret(key, record, aad) {
  checkKey(key);
  if (record.iv?.length !== IV_BYTES || record.authTag?.length !== TAG_BYTES) throw new Error("malformed secret record");
  const decipher = createDecipheriv("aes-256-gcm", key, record.iv, { authTagLength: TAG_BYTES });
  decipher.setAAD(Buffer.from(String(aad)));
  decipher.setAuthTag(record.authTag);
  return Buffer.concat([decipher.update(record.ciphertext), decipher.final()]).toString("utf8");
}
