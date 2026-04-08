import {ApiTarget} from 'Types/api';

import {alerts} from 'Store/globalStore';

import api from 'Utility/api';

export enum EventName {
  INVESTOR_CREATE = 'investor.create',
  INVESTOR_UPDATE = 'investor.update',
  INVESTOR_DELETE = 'investor.delete',
  INVESTOR_SIGNED = 'investor.signed',
  INVESTOR_FUNDED = 'investor.funded',
  INVESTOR_ACCEPTED = 'investor.accepted',
}

export const sendTestEvent = async (
  url: string,
  eventName: EventName,
  securityToken: string | null
): Promise<void> => {
  try {
    const response = await api.post(ApiTarget.V1, 'webhooks/test_events', {
      body: JSON.stringify({
        url,
        event_name: eventName,
        security_token: securityToken,
      }),
      headers: {'Content-Type': 'application/json'},
    });

    const responseData = await response.json();

    if (response.ok) {
      alerts.add('success', 'A test webhook has been sent to the payload URL');
    } else {
      console.error(responseData.error);
      alerts.add('danger', 'An error occurred while sending the test webhook');
    }
  } catch (error) {
    console.error(error);
    alerts.add('danger', 'An error occurred while sending the test webhook');
  }
};
