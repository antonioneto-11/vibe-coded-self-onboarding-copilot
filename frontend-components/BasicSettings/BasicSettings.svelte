<script lang="ts">
  import * as yup from 'yup';
  import {debounce} from 'lodash';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import SectionContainer from 'Components/TeamSection/locals/SectionContainer.svelte';
  import HelpEmail from './locals/fields/HelpEmail.svelte';
  import SupportPhoneNumber from './locals/fields/SupportPhoneNumber.svelte';
  import PrimaryPresetAmount from './locals/fields/PrimaryPresetAmount.svelte';
  import SecondaryPresetAmount from './locals/fields/SecondaryPresetAmount.svelte';
  import TertiaryPresetAmount from './locals/fields/TertiaryPresetAmount.svelte';
  import PrimaryLogo from './locals/fields/PrimaryLogo.svelte';
  import HeaderLogo from './locals/fields/HeaderLogo.svelte';
  import FooterLogo from './locals/fields/FooterLogo.svelte';
  import MaximumFee from './locals/fields/MaximumFee.svelte';
  import FeeExemptionThreshold from './locals/fields/FeeExemptionThreshold.svelte';
  import MessageToClient from './locals/fields/MessageToClient.svelte';
  import FeeType from './locals/fields/FeeType.svelte';
  import FloatingContainer from 'Components/Common/FloatingContainer/FloatingContainer.svelte';
  import SaveButton from './locals/SaveButton.svelte';
  import type {OfferingDetailsParams} from 'Store/deals/agreements/offeringDetailsStore';
  import {ancillaryFeeSettingsStore} from './locals/ancillaryFeeSettingsStore';
  import {FeeType as AncillaryFeeType} from 'Utility/deals/settings/AncillaryFees';
  import {onMount} from 'svelte';
  import {updateBasicSettingsItems} from 'Utility/deals/launchChecklist/updateBasicSettings';
  import {isDealReadyForLaunchStore} from 'Components/Common/SideNavigationMenu/LaunchDeal/launchDealStore';
  import {patchBasicSettings} from 'Utility/deals/basicSettings/patchBasicSettings';
  import {alerts} from 'Store/globalStore';
  import {unmaskPrice} from 'Utility/formatters/mask';
  import {navLinksStore} from 'Store/navLinksStore';

  export let params: OfferingDetailsParams;

  const parsePresetAmount = (amount?: number) =>
    amount ? amount / 100 + '' : '';

  offeringDetailsStore.set({
    ...params,
    primary_preset_amount: parsePresetAmount(params.primary_preset_amount),
    secondary_preset_amount: parsePresetAmount(params.secondary_preset_amount),
    tertiary_preset_amount: parsePresetAmount(params.tertiary_preset_amount),
  });
  ancillaryFeeSettingsStore.initiliazeStore(params.ancillary_fee_settings);

  let isSaveButtonEnabled = false;

  const FORM_ID = 'basicSettingsForm';

  const handleInput = debounce(() => {
    isSaveButtonEnabled = true;
    isDealReadyForLaunchStore.set(false);
  }, 500);

  const handleSubmit = async () => {
    isSaveButtonEnabled = false;

    try {
      await patchBasicSettings(
        $offeringDetailsStore,
        $ancillaryFeeSettingsStore
      );

      alerts.add(
        'success',
        'Basic settings section updated successfully',
        true,
        true
      );

      updateBasicSettingsItems();
    } catch {
      alerts.add('danger', 'Something went wrong', true, true);
    } finally {
      await navLinksStore.fetchNavLinks();
    }
  };

  onMount(() => {
    updateBasicSettingsItems();
  });

  $: {
    if ($ancillaryFeeSettingsStore.charge_fee === 'false') {
      ancillaryFeeSettingsStore.set({
        ...$ancillaryFeeSettingsStore,
        fee_maximum: '',
        fee_percentage: '',
        flat_fee: '',
        transaction_threshold: '',
      });
    }
  }

  const optionalPresetAmountSchema = yup
    .string()
    .test(
      'is-positive',
      'Value must be a positive number',
      price => !price || (price && parseFloat(unmaskPrice(price)) > 0.01)
    );

  const validationSchema = yup.object().shape({
    primary_preset_amount: optionalPresetAmountSchema,
    secondary_preset_amount: optionalPresetAmountSchema,
    tertiary_preset_amount: optionalPresetAmountSchema,
  });
</script>

<div class="row">
  <div class="col-xl-12 mb-4">
    <div class="content">
      <Form
        id={FORM_ID}
        class="basic-settings-form"
        on:input={handleInput}
        on:submit={handleSubmit}
        schema={validationSchema}
      >
        <SectionContainer id="support-information" title="Support Information">
          <HelpEmail />
          <SupportPhoneNumber />
        </SectionContainer>
        <SectionContainer title="Landing Page Appearance" id="logos-upload">
          <PrimaryLogo />
          <HeaderLogo />
          <FooterLogo />
        </SectionContainer>
        <SectionContainer
          title="Preset Prices"
          description="Override the default, selectable purchase prices on the invitation page"
          id={'preset-prices'}
        >
          <PrimaryPresetAmount />
          <SecondaryPresetAmount />
          <TertiaryPresetAmount />
        </SectionContainer>
        <SectionContainer
          id="ancillary-fee-settings"
          title="Ancillary Fee settings"
        >
          <div>
            <span>Would you like to charge a fee?</span>
            <div class="radio-group">
              <label>
                <input
                  type="radio"
                  bind:group={$ancillaryFeeSettingsStore.charge_fee}
                  value="true"
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  bind:group={$ancillaryFeeSettingsStore.charge_fee}
                  value="false"
                />
                No
              </label>
            </div>
          </div>
          {#if $ancillaryFeeSettingsStore.charge_fee === 'true'}
            <FeeType />
            {#if $ancillaryFeeSettingsStore.fee_type !== AncillaryFeeType.Flat}
              <MaximumFee />
            {/if}
            <FeeExemptionThreshold />
            <MessageToClient />
          {/if}
        </SectionContainer>
      </Form>
      {#if isSaveButtonEnabled}
        <FloatingContainer>
          <SaveButton form={FORM_ID} />
        </FloatingContainer>
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .content {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-bottom: 2.5rem;
    width: 44rem;
    margin: 0 auto;
  }

  :global(.basic-settings-form) {
    width: 100%;

    & > :global(*) + :global(*) {
      margin-top: 1.25rem;
    }
  }

  .row {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }

  .radio-group {
    display: flex;

    & > * + * {
      margin-left: 1.5rem;
    }

    & > label {
      display: flex;

      & > input {
        margin-right: 0.5rem;
      }
    }
  }
</style>
