export const humanDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  });
};

export const humanShortDate = (
  date: string,
  preventTimezoneConversion = false
): string => {
  if (!date) return '';

  if (preventTimezoneConversion) {
    const dateOnly = date.split('T')[0];
    return new Date(dateOnly + 'T00:00:00').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Formats a given date string into a short, human-readable date in the format:
 * `MMM DD, YYYY` (e.g., "Aug 10, 2022").
 *
 * @param {string} date - A date string in the format of `YYYY-MM-DD`.
 * @returns {string} A formatted date string in the form `MMM DD, YYYY`.
 */
export const humanShortDateLocal = (date: string): string => {
  if (!date) return '';

  return new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Formats a given date string into MM / DD / YYYY format with spaces around slashes:
 * `MM / DD / YYYY` (e.g., "09 / 10 / 1981").
 *
 * @param {string} date - A date string in the format of `YYYY-MM-DD`.
 * @returns {string} A formatted date string in the form `MM / DD / YYYY`.
 */
export const formatSlashDate = (date: string): string => {
  if (!date) return '';

  const dateObject = new Date(date + 'T00:00:00');

  const month = String(dateObject.getMonth() + 1).padStart(2, '0');
  const day = String(dateObject.getDate()).padStart(2, '0');
  const year = dateObject.getFullYear();

  return `${month} / ${day} / ${year}`;
};
