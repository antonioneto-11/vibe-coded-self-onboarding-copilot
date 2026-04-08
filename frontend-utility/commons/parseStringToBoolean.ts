/**
 * Parse a string to a boolean
 * @param value - The string to parse
 * @returns The boolean value. If the value is not a string, it will return false
 */
export const parseStringToBoolean = (value: string) => {
  if (typeof value !== 'string') return false;
  return value.trim().toLowerCase() === 'true';
};
