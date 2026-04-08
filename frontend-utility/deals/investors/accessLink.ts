import {fetchWithAuth} from 'Utility/fetchAuth';
import {alertStore} from 'Store/LocalAlertStore';

export const sendAccessLink = async (
  investorId: number,
  emailAddress: string,
  emailContent: string
) => {
  const requestBody = JSON.stringify({
    email_address: emailAddress,
    email_content: emailContent,
  });
  const response = await fetchWithAuth(`${investorId}/send_access_link_email`, {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: requestBody,
  });

  if (response.ok) {
    alertStore.setAlert({
      type: 'success',
      message: `Access link sent to ${emailAddress}`,
    });
  } else {
    alertStore.setAlert({
      type: 'danger',
      message: 'Failed to send access link email',
    });
  }
};
