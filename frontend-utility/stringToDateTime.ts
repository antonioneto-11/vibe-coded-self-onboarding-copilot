import {DateTime} from 'luxon';

export const stringToDateTime = (
  dateInUtc: string,
  zone: string,
  format: string
) => {
  const date = DateTime.fromISO(dateInUtc).setZone(zone);

  return [date.toFormat(format), date.toISO()];
};
