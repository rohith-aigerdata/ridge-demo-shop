// Actors and roles model. Pure data, no I/O.
export const ACTOR_TYPES = Object.freeze(["user", "agent", "service"]);

export const PERMISSIONS = Object.freeze({
  SECRET_READ: "secret:read",
  SECRET_WRITE: "secret:write",
  SECRET_ROTATE: "secret:rotate",
  AUDIT_READ: "audit:read",
});

export const ROLE_PERMISSIONS = Object.freeze({
  admin: Object.freeze(["secret:read", "secret:write", "secret:rotate", "audit:read"]),
  maintainer: Object.freeze(["secret:write", "secret:rotate"]),
  agent: Object.freeze(["secret:read"]),
  viewer: Object.freeze([]),
});

export function can(role, permission) {
  return Object.hasOwn(ROLE_PERMISSIONS, role) && ROLE_PERMISSIONS[role].includes(permission);
}
