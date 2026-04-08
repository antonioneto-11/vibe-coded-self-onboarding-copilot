import {DateTime} from 'luxon';

export const getUserTimezoneLabel = (): string => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';

    const dt = tz ? DateTime.now().setZone(tz) : DateTime.now();
    const offset = dt.toFormat('ZZ');
    const gmt = `GMT${offset}`;

    const isPseudoTz =
      tz.startsWith('GMT') || tz.startsWith('UTC') || tz.startsWith('Etc/GMT');
    const city =
      !isPseudoTz && tz.includes('/')
        ? (tz.split('/').pop() || '').replace(/_/g, ' ')
        : '';

    return city ? `${city}, ${gmt}` : gmt;
  } catch {
    return 'GMT';
  }
};
