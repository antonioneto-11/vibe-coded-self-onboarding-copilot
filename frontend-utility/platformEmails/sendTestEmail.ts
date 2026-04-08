import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alertStore} from 'Store/LocalAlertStore';

export const sendTestEmail = async (
  dealId: number,
  emailKind: string,
  toEmail: string,
  emailTitle?: string
): Promise<boolean> => {
  try {
    await api.postJson(
      ApiTarget.V1,
      `deals/${dealId}/platform_emails/${emailKind}/send_test_email`,
      {to_email: toEmail}
    );

    const displayName = emailTitle || emailKind;
    alertStore.setAlert({
      type: 'success',
      message: `Test email for ${displayName} sent successfully to ${toEmail}`,
    });
    return true;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message:
        error instanceof Error ? error.message : 'Failed to send test email',
    });
    return false;
  }
};
