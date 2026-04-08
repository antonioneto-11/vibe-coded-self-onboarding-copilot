import {DateTime} from 'luxon';

const MINUTE_INCREMENT_STEP = 30;

export const LUXON_FORMAT = 'MMM dd, yyyy - hh:mm a ZZZZ';
export const LUXON_ZONE = 'America/New_York';

// Round up to nearest 30min interval
let now = DateTime.now().set({hour: 12}).setZone(LUXON_ZONE);
const currentMinutes = now.toObject().minute;
now = now.plus({
  minutes:
    Math.ceil(currentMinutes / MINUTE_INCREMENT_STEP) * MINUTE_INCREMENT_STEP -
    currentMinutes,
});

export const dateFieldOptions = (future = false) => {
  return {
    allowInvalidPreload: true,
    dateFormat: 'M d, Y - h:i K (ET)',
    enableTime: true,
    ...(future && {minDate: now.toFormat(LUXON_FORMAT)}),
    minuteIncrement: MINUTE_INCREMENT_STEP,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onReady: (_a: any, _b: any, {input}: any) => {
      input.onkeydown = function (e: KeyboardEvent) {
        if (['Delete', 'Escape'].includes(e.code)) {
          this._flatpickr.clear();
        }
      };
    },
  };
};
