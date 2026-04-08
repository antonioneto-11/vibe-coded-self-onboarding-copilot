import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
import {
  BasicSettingsStepName,
  SectionName,
  launchChecklistStore,
} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
import {ancillaryFeeSettingsStore} from 'Components/BasicSettings/locals/ancillaryFeeSettingsStore';
import {get} from 'svelte/store';
import {FeeType} from '../settings/AncillaryFees';

export const updateBasicSettingsItems = () => {
  launchChecklistStore.updateProgress(
    SectionName.BASIC_SETTINGS,
    BasicSettingsStepName.ADD_SUPPORT_INFORMATION,

    !!get(offeringDetailsStore).help_email &&
      !!get(offeringDetailsStore).support_phone_number
  );

  launchChecklistStore.updateProgress(
    SectionName.BASIC_SETTINGS,
    BasicSettingsStepName.UPLOAD_LOGOS,
    !!get(offeringDetailsStore).primary_logo
  );

  launchChecklistStore.updateProgress(
    SectionName.BASIC_SETTINGS,
    BasicSettingsStepName.SET_PRESET_PRICES,
    !!get(offeringDetailsStore).primary_preset_amount
  );

  const feeType = get(ancillaryFeeSettingsStore).fee_type || FeeType.Flat;

  if (get(ancillaryFeeSettingsStore).charge_fee === 'true') {
    switch (feeType) {
      case FeeType.Flat:
        launchChecklistStore.updateProgress(
          SectionName.BASIC_SETTINGS,
          BasicSettingsStepName.SET_ANCILLARY_FEES,
          !!get(ancillaryFeeSettingsStore).flat_fee
        );
        break;

      case FeeType.Percentage:
        launchChecklistStore.updateProgress(
          SectionName.BASIC_SETTINGS,
          BasicSettingsStepName.SET_ANCILLARY_FEES,
          !!get(ancillaryFeeSettingsStore).fee_percentage
        );
        break;

      case FeeType.FlatAndPercentage:
        launchChecklistStore.updateProgress(
          SectionName.BASIC_SETTINGS,
          BasicSettingsStepName.SET_ANCILLARY_FEES,

          !!get(ancillaryFeeSettingsStore).fee_percentage &&
            !!get(ancillaryFeeSettingsStore).flat_fee
        );
        break;
    }

    if (get(ancillaryFeeSettingsStore).charge_fee === 'false') {
      launchChecklistStore.updateProgress(
        SectionName.BASIC_SETTINGS,
        BasicSettingsStepName.SET_ANCILLARY_FEES,
        true
      );
    }
  }
};
