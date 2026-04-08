import type {AnlyticsResponse} from 'Store/enterpriseStore';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {getDealIdFromUrl as dealId} from 'Utility/url';

export type Layout = {
  component: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export type Dashboard = {
  title: string;
  embedUrl: string;
  url: string;
  layout: Layout | null;
};

export type AnalyticsResponseV2 = {
  [key: string]: Dashboard;
};

export const getAnalyticsObject = async (
  dashboard_key: string
): Promise<{
  dashboard_embed_url_object: AnalyticsResponseV2 | AnlyticsResponse;
}> => {
  const response = await api.get(
    ApiTarget.V1,
    `deals/${dealId()}/analytics_dashboard_info?dashboard_key=${dashboard_key}`
  );
  const data = await response.json();

  return data;
};
