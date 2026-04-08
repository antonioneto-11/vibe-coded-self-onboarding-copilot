/**
 * Shared password validation constants
 * This ensures consistency across all password validation in the frontend
 */

/**
 * Password validation regex that enforces:
 * - At least one letter (A-Z or a-z)
 * - At least one digit (0-9)
 * - Only non-whitespace characters allowed
 * - Length between 10 and 64 characters
 */
export const VALID_PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)\S{10,64}$/;

/**
 * Password validation error message
 */
export const PASSWORD_VALIDATION_MESSAGE =
  'Password must have between 10 and 64 characters, and contain at least one letter and one number.';
