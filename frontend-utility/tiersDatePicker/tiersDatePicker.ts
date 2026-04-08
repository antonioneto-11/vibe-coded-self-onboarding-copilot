import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {DateTime} from 'luxon';

const MINUTE_INCREMENT_STEP = 30;

const LUXON_ZONE = 'America/New_York';

// Round up to the next 30-minute slot based on current ET time
const computeNextThirtyMinuteSlotET = (): Date => {
  const nowET = DateTime.now()
    .setZone(LUXON_ZONE)
    .set({second: 0, millisecond: 0});
  const minutes = nowET.minute;
  const remainder = minutes % MINUTE_INCREMENT_STEP;
  const delta = remainder === 0 ? 0 : MINUTE_INCREMENT_STEP - remainder;
  return nowET.plus({minutes: delta}).toJSDate();
};

const locale = {
  weekdays: {
    shorthand: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    longhand: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
  },
};

export const dateFieldOptions = (
  future = false,
  incentiveTier: IncentiveTier
) => {
  return {
    allowInvalidPreload: true,
    dateFormat: 'M d, Y - h:i K',
    enableTime: true,
    ...(future && {minDate: computeNextThirtyMinuteSlotET()}),
    minuteIncrement: MINUTE_INCREMENT_STEP,
    locale,
    onReady: (selectedDates, dateStr, instance) => {
      instance.calendarContainer?.classList.add(
        'custom-flatpickr-for-consumable-codes'
      );

      if (instance.input?.parentElement) {
        instance.input.parentElement.onkeydown = (e: KeyboardEvent) => {
          if (['Delete', 'Escape'].includes(e.code)) {
            instance.clear();
            incentiveTier.activeAt = null;
          }
        };
      }
    },
  };
};

// Serialize Date(s) to ISO UTC without milliseconds
const toIsoNoMs = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');

export const toISO = (date: Date | null | undefined): string | null => {
  if (!date) return null;
  return toIsoNoMs(date);
};

export const rangeToISO = (
  dates: [Date, Date] | Date[] | null | undefined
): {start: string | null; end: string | null} => {
  if (!dates || dates.length < 2) return {start: null, end: null};
  const [start, end] = dates as [Date, Date];
  return {start: toIsoNoMs(start), end: toIsoNoMs(end)};
};
