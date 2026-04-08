import {fetchWithAuth} from 'Utility/fetchAuth';

export const createOtpVerification = async (
  subscriptionId: number,
  channel: string
): Promise<{success: boolean}> => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify({
      channel: channel,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  return fetchWithAuthWrapper(
    `/ibex/members/${subscriptionId}/twilio/otp_verifications`,
    fetchOptions
  );
};

export const checkOtpVerification = (
  subscriptionId: number,
  code: string
): Promise<{success: boolean}> => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify({
      code: code,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  return fetchWithAuthWrapper(
    `/ibex/members/${subscriptionId}/twilio/otp_verification_checks`,
    fetchOptions
  );
};

const fetchWithAuthWrapper = async (
  url: string,
  fetchOptions: RequestInit
): Promise<{success: boolean}> => {
  try {
    const response = await fetchWithAuth(url, fetchOptions);
    if (!response.ok) {
      throw new Error(
        `${response.statusText} ${response.status}. Something went wrong.`
      );
    }

    const body = await response.json();

    return body.data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
