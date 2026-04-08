import dayjs from 'dayjs';

export const getCustomSelectionLabel = (
  startDate: string,
  endDate: string
): string => {
  if (!startDate || !endDate) {
    return '';
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

const formatDate = (date: string): string => {
  return dayjs(date).format('MMM D, YYYY');
};

export type DateRange = {
  label: string;
  startDate: string;
  endDate: string;
};
