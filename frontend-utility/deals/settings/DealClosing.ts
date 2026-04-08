import internalApi from 'Utility/internalApi';

export type DealClosingInformation = {
  is_toggle_btn_disabled?: boolean;
  scheduled_close_date: string;
  scheduled_disable_payment_date: string;
  expiry_date: string;
  target_raise_amount: number;
  prevent_payments: boolean;
  prevent_document_uploads: boolean;
};

export const updateDealClosingInformation = async (
  dealId: number,
  dealClosingInformation: DealClosingInformation
): Promise<void> => {
  const response = await internalApi.put(
    `deals/${dealId}/settings/deal_closing`,
    {
      body: JSON.stringify(dealClosingInformation),
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    const {message} = await response.json();

    throw new Error(message);
  }
};
