import {DateTime} from 'luxon';

export const dateWithZone = (date: Date, zone: string) => {
  const rawDate = date?.toString();
  const convertedDate =
    date &&
    DateTime.fromJSDate(date).setZone(zone, {keepLocalTime: true}).toISO();

  return [rawDate, convertedDate];
};
