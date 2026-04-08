import type {Campaign} from './types';

export const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);

  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export const formatTime = (isoDate: string) => {
  const date = new Date(isoDate);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/New_York',
  });
};

export const getStatusBadgeType = (campaign: Campaign) => {
  switch (campaign.status_string) {
    case 'Active':
      return 'success';
    case 'Closed':
      return 'gray';
    case 'Scheduled':
      return 'blue';
  }
};

export const getStartDate = (campaign: Campaign) => {
  const date: string = campaign.scheduled_start || campaign.created_at;

  return `${formatDate(date)} ${formatTime(date)} ET`;
};

export const getCampaignEndDate = (campaign: Campaign) => {
  const date =
    campaign.campaign_type === 'crowdfunding_closing'
      ? campaign.opt_out_window
      : campaign.opt_in_window;

  return date ? `${formatDate(date)} ${formatTime(date)} ET` : 'N/A';
};
