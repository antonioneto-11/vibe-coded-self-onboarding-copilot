import {getLocalTimeZone, today} from '@internationalized/date';
import type {DateRange} from 'Utility/dateRangePicker';

const localTZ = getLocalTimeZone();
const currentDate = today(localTZ);

export const datesRanges: Map<string, DateRange> = new Map([
  [
    'today',
    {
      label: 'Today',
      startDate: currentDate.toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'yesterday',
    {
      label: 'Yesterday',
      startDate: currentDate.subtract({days: 1}).toString(),
      endDate: currentDate.subtract({days: 1}).toString(),
    },
  ],
  [
    'pastWeek',
    {
      label: 'Past week',
      startDate: currentDate.subtract({weeks: 1}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'past4Weeks',
    {
      label: 'Past 4 weeks',
      startDate: currentDate.subtract({weeks: 4}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'allTime',
    {
      label: 'All time',
      startDate: null,
      endDate: null,
    },
  ],
  [
    'custom',
    {
      label: 'Custom date range',
      startDate: currentDate.toString(),
      endDate: currentDate.toString(),
    },
  ],
]);

export const defaultRange = datesRanges.get('past4Weeks');
