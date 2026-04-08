import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export const requestRefund = async (investorId: number): Promise<boolean> => {
  const payload = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
  };
  const response = await api.post(
    ApiTarget.V1,
    `investors/${investorId}/transactions/request_refund/process`,
    payload
  );

  const responseData = await response.json();

  if (response && response.ok) {
    return true;
  } else {
    throw new Error(responseData ? responseData.error : 'Server Error');
  }
};
