import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {dealStore} from 'Store/deals/settings/DealCampaigns/dealStore';
import {get} from 'svelte/store';
import {DateTime, Interval} from 'luxon';

export const ZONE = 'America/New_York';
export const LUXON_FORMAT = "MMM dd, yyyy - hh:mm a '(ET)'";

export const isDealExpired = (formCEndDate?: string): boolean => {
  if (!formCEndDate) return false;

  const formattedFormCEndDate = DateTime.fromISO(formCEndDate).setZone(ZONE);
  return formattedFormCEndDate < DateTime.now().setZone(ZONE);
};

export const canPublishClosingCampaign = (
  formCFilingDate?: string,
  scheduledStartDate?: string,
  formCEndDate?: string
): boolean => {
  if (isDealExpired(formCEndDate)) {
    return false;
  }

  const formattedScheduledDate = DateTime.fromFormat(
    scheduledStartDate || '',
    LUXON_FORMAT,
    {zone: ZONE}
  )
    .setZone(ZONE)
    .startOf('day');

  const formattedFormCFilingDate = DateTime.fromISO(formCFilingDate)
    .setZone(ZONE)
    .startOf('day');

  const diff = Interval.fromDateTimes(
    formattedFormCFilingDate,
    formattedScheduledDate
  );

  return diff.isValid && diff.length('days') >= 21;
};

export const publishCampaign = async campaignData => {
  const fetchOptions = {
    method: 'POST',
    body: campaignParams(campaignData),
    headers: {'content-type': 'application/json'},
  };
  const url: URL = new URL(
    `deals/${get(dealStore).id}/settings/campaigns`,
    originURL
  );

  try {
    await fetchWithAuth(url.toString(), fetchOptions);
  } catch (error) {
    console.error(error);
  }
};

export const updateCampaign = async (campaignData, campaignId) => {
  const fetchOptions = {
    method: 'PATCH',
    body: campaignParams(campaignData),
    headers: {'content-type': 'application/json'},
  };
  const url: URL = new URL(
    `deals/${get(dealStore).id}/settings/campaigns/${campaignId}`,
    originURL
  );

  try {
    await fetchWithAuth(url.toString(), fetchOptions);
  } catch (error) {
    console.error(error);
  }
};

const campaignParams = campaignData => {
  return JSON.stringify({
    deal_email_campaign: campaignData,
    scheduled_start_in_et: campaignData.scheduled_start,
  });
};
