import {EmailTypes} from 'Types/Ttw/TtwTypes';

export type EmailDrawerData = {
  [key: string]: {
    title: string;
    defaultSubject: string;
  };
};

export const getEmailDrawerData = (
  userName: string,
  companyName: string
): EmailDrawerData => {
  return {
    [EmailTypes.INTRODUCTION_EMAIL]: {
      title: 'Introduction Email',
      defaultSubject: `Get Ready: ${companyName} Reservation Round is Launching Soon!`,
    },
    [EmailTypes.ONE_DAY_REMINDER_EMAIL]: {
      title: '1 Day Reminder Email',
      defaultSubject: `${userName}, Campaign Is Almost Here!`,
    },
    [EmailTypes.TWO_DAY_REMINDER_EMAIL]: {
      title: '2 Day Reminder Email',
      defaultSubject: '[REMINDER]: Your Reservation is Still Pending',
    },
    [EmailTypes.SEVEN_DAY_REMINDER_EMAIL]: {
      title: '7 Day Reminder Email',
      defaultSubject: `Last Chance: Confirm Your ${companyName} Reservation Today`,
    },
    [EmailTypes.CONFIRMATION_EMAIL]: {
      title: 'Confirmation Email',
      defaultSubject: '[Confirmed] You’ve Officially Reserved 🎉',
    },
  };
};
