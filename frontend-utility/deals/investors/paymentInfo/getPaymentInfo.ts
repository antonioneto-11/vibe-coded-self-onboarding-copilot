import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {PaymentInfo} from 'Store/ibex/checkouts/paymentInfoStore';

export const getPaymentInfo = async (
  dealId: number,
  investorId: number
): Promise<PaymentInfo> => {
  const body = await api.getJson<PaymentInfo>(
    ApiTarget.Internal,
    `deals/${dealId}/investors/${investorId}/payment_section_info`
  );

  return body;
};
