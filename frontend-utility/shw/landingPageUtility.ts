import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alertStore} from 'Store/LocalAlertStore';

export const getQrCode = async (id: number): Promise<string> => {
  const url = `shw/${id}/page/qr_code`;
  try {
    const response = await api.getJson(ApiTarget.V1, url);
    return response as string;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong trying to get the QR code: ${error?.message}`,
    });
    return null;
  }
};
