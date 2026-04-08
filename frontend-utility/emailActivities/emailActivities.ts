type EventTooltips = {
  [key: string]: string;
};

export const emailEventTooltips: EventTooltips = {
  sent: 'Total number of emails sent.',
  opened:
    'The percent of people who opened an email after being receiving one.',
  clicked: 'The percent of people who clicked after opening an email.',
  bounced: 'The percent of emails that bounced after being sent.',
  ctr: 'The percent of people who clicked after opening an email.',
};
