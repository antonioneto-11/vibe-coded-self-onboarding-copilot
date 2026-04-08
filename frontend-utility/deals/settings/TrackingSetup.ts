import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export interface TrackingSetupData {
  id: number | null;
  status: string;
  gtm_account_id: string | null;
  gtm_container_id: string | null;
  gtm_container_public_id: string | null;
  gtm_workspace_id: string | null;
  ga4_measurement_id: string | null;
  facebook_pixel_id: string | null;
  facebook_pixel_name: string | null;
  error_message: string | null;
  configuration: Record<string, unknown>;
}

export interface GtmAccount {
  id: string;
  name: string;
  containers: Array<{id: string; name: string; public_id: string}>;
}

export interface Ga4Property {
  property_id: string;
  property_name: string;
  account_name: string;
  streams: Array<{
    stream_id: string;
    stream_name: string;
    measurement_id: string;
  }>;
}

export interface FacebookPixel {
  id: string;
  name: string;
  ad_account_id: string;
}

export interface ConnectedAccountsResponse {
  gtm_accounts: GtmAccount[];
  ga4_properties: Ga4Property[];
  facebook_pixels: FacebookPixel[];
  google_connected: boolean;
  facebook_connected: boolean;
  error?: string;
}

export interface TrackingSetupUpdateParams {
  gtm_account_id: string;
  gtm_container_id: string | null;
  gtm_container_public_id: string | null;
  ga4_measurement_id: string;
  facebook_pixel_id: string | null;
  facebook_pixel_name: string | null;
  configuration: {create_new_container: boolean; create_new_pixel: boolean};
}

export const fetchConnectedAccounts = async (
  dealId: number
): Promise<ConnectedAccountsResponse> => {
  const response = await api.get(
    ApiTarget.Internal,
    `deals/${dealId}/tracking_setup/connected_accounts`
  );

  return response.json();
};

export const updateTrackingSetup = async (
  dealId: number,
  params: TrackingSetupUpdateParams
): Promise<{data?: TrackingSetupData; error?: string}> => {
  const response = await api.patch(
    ApiTarget.Internal,
    `deals/${dealId}/tracking_setup`,
    {
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({tracking_setup: params}),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    return {error: data.error || 'Configuration failed'};
  }

  return {data};
};
