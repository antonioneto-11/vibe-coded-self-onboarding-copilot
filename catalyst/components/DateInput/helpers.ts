import type {DateValue} from '@internationalized/date';
import {parseDate} from '@internationalized/date';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(advancedFormat);
dayjs.extend(customParseFormat);

export const toMeltDate = (date: string) => {
  // capture any edge cases where the date is not parsable
  if (!date || date === '' || date === undefined || date === 'undefined') {
    console.warn('Date is not parsable');
    return undefined;
  }
  // take in any format and return a valid date supported by the melt ui date input
  const _date = dayjs(date).format('YYYY-MM-DD');
  return parseDate(_date);
};

export const fromMeltDate = (date: DateValue) => {
  if (!date) {
    console.warn('Date is not parsable');
    // return empty string to support empty date input
    return '';
  }
  return date.toString();
};

export const formatToInputDate = ({
  year,
  month,
  day,
  format = 'YYYY-MM-DD',
}: {
  year: string;
  month: string;
  day: string;
  format?: string;
}) => {
  if (!year || !month || !day) return undefined;

  if (year.length !== 4) return undefined;

  if (year.startsWith('0')) return undefined;

  const paddedMonth = month.padStart(2, '0');
  const paddedDay = day.padStart(2, '0');
  const dateString = `${year}-${paddedMonth}-${paddedDay}`;

  const date = dayjs(dateString, 'YYYY-MM-DD', true);

  if (!date.isValid()) return undefined;

  return date.format(format);
};

export const formatToVanillaDate = (date: string) => {
  const _date = dayjs(date).format('YYYY-MM-DD');
  return _date;
};
