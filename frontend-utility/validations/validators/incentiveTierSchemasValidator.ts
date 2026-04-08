import {DateTime} from 'luxon';

export const isValidDate = value => {
  if (!value) return false;

  const format = 'd MMM yyyy, h:mm a';
  const date = DateTime.fromFormat(value.trim(), format);

  return date.isValid;
};

export const isValidDateISO = value => {
  if (!value || typeof value !== 'string') {
    return false;
  }

  const date = DateTime.fromISO(value.trim());

  return date.isValid;
};

export const isValidDateRange = value => {
  if (!value || !value.includes(' to ')) return false;

  const [startStr, endStr] = value.split(' to ');
  if (!startStr || !endStr) return false;

  const format = 'd MMM yyyy, h:mm a';
  const startDate = DateTime.fromFormat(startStr.trim(), format);
  const endDate = DateTime.fromFormat(endStr.trim(), format);

  return startDate.isValid && endDate.isValid && endDate > startDate;
};

export const isFundedByAfterOrEqualEndDate = (fundedBy, {parent}) => {
  if (!fundedBy || !parent.tierRange || !parent.tierRange.includes(' to '))
    return true;

  const [, endStr] = parent.tierRange.split(' to ');
  if (!endStr) return true;

  const format = 'd MMM yyyy, h:mm a';

  const fundedByDate = DateTime.fromFormat(fundedBy.trim(), format);
  const endDate = DateTime.fromFormat(endStr.trim(), format);

  return fundedByDate >= endDate;
};
