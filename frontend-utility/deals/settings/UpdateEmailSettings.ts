import {fetchWithAuth} from 'Utility/fetchAuth';

export interface GlobalSettings {
  from_email_name: string;
  from_email_address: string;
  emails_header_image_url: null | string;
}
interface GlobalSettingsResponse {
  message: string;
  settings: GlobalSettings;
}

export const updateGlobalSettings = async (
  body: FormData
): Promise<GlobalSettingsResponse> => {
  const fetchOptions = {
    method: 'POST',
    body: body,
  };

  try {
    const response = await fetchWithAuth(
      '../email_message_overrides/update_global_settings',
      fetchOptions
    );

    const json = await response.json();

    if (response.ok) return json.data;

    throw new Error(json.error.message);
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
