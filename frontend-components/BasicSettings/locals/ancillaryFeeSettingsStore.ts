import {writable} from 'svelte/store';
import type {FeeType} from 'Utility/deals/settings/AncillaryFees';
import {centsToDollar} from 'Utility/deals/settings/AncillaryFees';

export type InitialAncillaryFeeSettings = {
  fee_maximum_cents: number | null;
  fee_percentage: number | null;
  fee_type: FeeType;
  flat_fee_cents: number | null;
  message_to_client: string | null;
  transaction_threshold_cents: number | null;
  ancillary_fee_formatted: string | null;
};

export type MaskedAncillaryFeeSettings = {
  fee_maximum: string | null;
  fee_percentage: string | null;
  flat_fee: string | null;
  transaction_threshold: string | null;
};

export type AncillaryFeeSettings = {
  charge_fee: 'true' | 'false';
  fee_maximum: string | null;
  fee_percentage: string | null;
  fee_type: FeeType;
  flat_fee: string | null;
  message_to_client: string | null;
  transaction_threshold: string | null;
};

const createAncillaryFeeSettingsStore = () => {
  const ancillaryFeeSettingsStore = writable<AncillaryFeeSettings>(null);

  const {set, subscribe} = ancillaryFeeSettingsStore;

  const initiliazeStore = (initialSettings: InitialAncillaryFeeSettings) => {
    set({
      charge_fee:
        !!initialSettings.fee_percentage || !!initialSettings.flat_fee_cents
          ? 'true'
          : 'false',
      fee_type: initialSettings.fee_type,
      fee_maximum: centsToDollar(initialSettings.fee_maximum_cents),
      fee_percentage: String(initialSettings.fee_percentage || ''),
      flat_fee: centsToDollar(initialSettings.flat_fee_cents),
      message_to_client: initialSettings.message_to_client,
      transaction_threshold: centsToDollar(
        initialSettings.transaction_threshold_cents
      ),
    });
  };

  return {
    set,
    subscribe,
    initiliazeStore,
  };
};

export const ancillaryFeeSettingsStore = createAncillaryFeeSettingsStore();
