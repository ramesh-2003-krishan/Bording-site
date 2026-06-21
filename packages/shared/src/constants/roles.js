/**
 * Application role constants.
 * Used across services for registration, authorization, and access control.
 */
export const ROLES = Object.freeze({
  OWNER: 'OWNER',
  FINDER: 'FINDER',
  ADMIN: 'ADMIN',
});

export const ALL_ROLES = Object.freeze(Object.values(ROLES));

/**
 * @param {string} role
 * @returns {boolean}
 */
export function isValidRole(role) {
  return ALL_ROLES.includes(role);
}
