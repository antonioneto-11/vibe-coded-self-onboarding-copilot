import type {AncillaryFeeSettings} from 'Components/BasicSettings/locals/ancillaryFeeSettingsStore';
import type {OfferingDetails} from 'Store/deals/agreements/offeringDetailsStore';
import internalApi from 'Utility/internalApi';
import {maskedToCents} from '../settings/AncillaryFees';
import {unmaskPrice} from 'Utility/formatters/mask';

let abortController = new AbortController();

export const patchBasicSettings = async (
  offeringDetails: OfferingDetails,
  ancillaryFeeSettings: AncillaryFeeSettings
) => {
  abortController.abort();
  abortController = new AbortController();

  const response = await internalApi.patch(
    `deals/${offeringDetails.id}/basic_settings`,
    {
      body: basicSettingsUpdateParams(offeringDetails, ancillaryFeeSettings),
      signal: abortController.signal,
    }
  );

  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.message);
  }

  return response.json();
};

const basicSettingsUpdateParams = (
  offeringDetails: OfferingDetails,
  ancillaryFeeSettings: AncillaryFeeSettings
) => {
  const formData = new FormData();

  formData.append(
    'support_information[help_email]',
    offeringDetails.help_email
  );
  formData.append(
    'support_information[support_phone_number]',
    offeringDetails.support_phone_number
  );

  if (offeringDetails.primary_logo instanceof File) {
    formData.append('logos[primary_logo]', offeringDetails.primary_logo);
  }
  if (offeringDetails.header_logo instanceof File) {
    formData.append('logos[header_logo]', offeringDetails.header_logo);
  }
  if (offeringDetails.footer_logo instanceof File) {
    formData.append('logos[footer_logo]', offeringDetails.footer_logo);
  }

  const primaryPresetAmount = offeringDetails.primary_preset_amount
    ? maskedToCents(
        unmaskPrice(offeringDetails.primary_preset_amount)
      ).toString()
    : '';

  const secondaryPresetAmount = offeringDetails.secondary_preset_amount
    ? maskedToCents(
        unmaskPrice(offeringDetails.secondary_preset_amount)
      ).toString()
    : '';

  const tertiaryPresetAmount = offeringDetails.tertiary_preset_amount
    ? maskedToCents(
        unmaskPrice(offeringDetails.tertiary_preset_amount)
      ).toString()
    : '';

  formData.append('preset_prices[primary_preset_amount]', primaryPresetAmount);
  formData.append(
    'preset_prices[secondary_preset_amount]',
    secondaryPresetAmount
  );
  formData.append(
    'preset_prices[tertiary_preset_amount]',
    tertiaryPresetAmount
  );

  const flatFeeCents = ancillaryFeeSettings.flat_fee
    ? maskedToCents(ancillaryFeeSettings.flat_fee).toString()
    : '';
  const feeMaximum = ancillaryFeeSettings.fee_maximum
    ? maskedToCents(ancillaryFeeSettings.fee_maximum).toString()
    : '';
  const transactionThreshold = ancillaryFeeSettings.transaction_threshold
    ? maskedToCents(ancillaryFeeSettings.transaction_threshold).toString()
    : '';
  formData.append(
    'ancillary_fee_settings[fee_type]',
    ancillaryFeeSettings.fee_type
  );
  formData.append(
    'ancillary_fee_settings[fee_percentage]',
    ancillaryFeeSettings.fee_percentage
  );
  formData.append('ancillary_fee_settings[flat_fee_cents]', flatFeeCents);
  formData.append('ancillary_fee_settings[fee_maximum_cents]', feeMaximum);
  formData.append(
    'ancillary_fee_settings[transaction_threshold_cents]',
    transactionThreshold
  );
  formData.append(
    'ancillary_fee_settings[message_to_client]',
    ancillaryFeeSettings.message_to_client
  );

  return formData;
};
