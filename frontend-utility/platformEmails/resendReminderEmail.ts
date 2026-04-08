import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alertStore} from 'Store/LocalAlertStore';

export const resendReminderEmail = async (
  dealId: number,
  investorId: number
): Promise<void> => {
  try {
    await api.postJson(
      ApiTarget.V1,
      `deals/${dealId}/platform_emails/investors/${investorId}/send_reminder_email`
    );

    alertStore.setAlert({
      type: 'success',
      message: 'Email was sent to the investor',
    });
  } catch (error) {
    alertStore.setAlert({type: 'danger', message: error.message});
  }
};
