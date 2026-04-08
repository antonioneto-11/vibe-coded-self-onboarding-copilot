import {getDealIdFromUrl as dealId} from 'Utility/url';
import internalApi from 'Utility/internalApi';
import {alerts} from 'Store/globalStore';

export enum FeeType {
  Flat = 'flat',
  Percentage = 'percentage',
  FlatAndPercentage = 'flat_and_percentage',
}

export type AncillaryFee = {
  feePercentage: number | null;
  flatFeeCents: number | null;
  transactionThresholdCents: number | null;
  feeMaximumCents: number | null;
  messageToClient: string | null;
  feeType: FeeType;
  createdAt?: Date;
};

export const centsToDollar = (cents: number | null): string => {
  return String(cents / 100 || '');
};

export const maskedToCents = (maskedFee: string): number | null => {
  const feeValue = parseFloat(maskedFee);

  return !maskedFee ? null : Math.round(feeValue * 100);
};

export const loadAncillaryFeefromApi = async (): Promise<AncillaryFee> => {
  let feeInformation: AncillaryFee;
  const response = await internalApi.get(
    `deals/${dealId()}/settings/payment_methods`
  );
  feeInformation = (await response.json()) as AncillaryFee;

  if (feeInformation === null) {
    feeInformation = {
      feePercentage: null,
      flatFeeCents: null,
      transactionThresholdCents: null,
      feeMaximumCents: null,
      messageToClient: null,
      feeType: FeeType.Flat,
    };
  }

  return feeInformation;
};

export const loadAncillaryFeeHistoryFromApi = async (): Promise<
  AncillaryFee[]
> => {
  let feeHistory: AncillaryFee[] = [];
  const response = await internalApi.get(
    `deals/${dealId()}/settings/fee_history`
  );
  feeHistory = (await response.json()) as AncillaryFee[];

  return feeHistory;
};

export const saveAncillaryFee = async (
  feeInformation: AncillaryFee
): Promise<AncillaryFee> => {
  try {
    const response = await internalApi.put(
      `deals/${dealId()}/settings/payment_methods`,
      {
        body: JSON.stringify(feeInformation),
        headers: {'Content-Type': 'application/json'},
      }
    );

    const updatedFeeInformation: AncillaryFee = await response.json();

    alerts.add('success', 'Successfully updated ancillary fee information');

    return updatedFeeInformation;
  } catch (_error) {
    alerts.add('error', 'Failed to update ancillary fee information');

    return feeInformation;
  }
};
