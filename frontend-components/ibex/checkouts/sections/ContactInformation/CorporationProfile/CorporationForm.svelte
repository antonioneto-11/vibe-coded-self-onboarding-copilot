<script lang="ts">
  import isMobile from 'is-mobile';
  import type * as yup from 'yup';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';

  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {getGapClass, getPaddingClass} from 'Catalyst/components/ThemeContext';

  import {businessNumberMask} from 'Utility/commons/tinMask';
  import {corporationValidationSchema} from 'Utility/validations/schemas';
  import {createCollapsingElement} from 'Utility/element/collapseElement';
  import {getFieldName, getError} from 'Utility/validations/utils';
  import {ukCode} from 'Utility/commons/countries/codes';

  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import EditState from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditState.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInputV2.svelte';
  import PhoneInput from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import TinBadgeWithPopover from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadgeWithPopover.svelte';

  export let valid: boolean = false;
  export let collectSmsMarketingConsent: boolean = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = corporationValidationSchema;

  let dirty: boolean = false;
  let errorList: Writable<Object> = writable({});
  let formEl;
  let formStore: Writable<Object>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let tinMask: any;
  let touched: Writable<{corporation?: {ein?: boolean}}> = writable({});

  const enableUkOnlyRegS = $dealFlags?.enable_uk_only_reg_s;
  const initialPhoneCountry = enableUkOnlyRegS ? ukCode : undefined;
  const prefix = 'corporation.';
  const corporationNameField = getFieldName(prefix, 'name');
  const corporationPhoneNumberField = getFieldName(prefix, 'phoneNumber');
  const corporationEinField = getFieldName(prefix, 'ein');

  $: countryCode = $entity.countryCode || 'US';
  $: corporationNameError = getError(prefix, 'name', $errorList);
  $: corporationPhoneNumberError = getError(prefix, 'phoneNumber', $errorList);
  $: corporationEinError = getError(prefix, 'ein', $errorList);
  $: gapClass = getGapClass();
  $: paddingClass = getPaddingClass();
  $: showMobileStyles = isMobile();
  $: tinMask = businessNumberMask(countryCode);

  const callback = async () => {
    if (dirty) await entity.createProfile();
  };

  const {
    elementState: formState,
    collapseElement,
    openElement,
  } = createCollapsingElement(callback);
</script>

{#if $formState.open}
  <div
    class="corporation-information-wrapper"
    data-testid="corporation-information-wrapper"
    use:collapseElement={valid}
  >
    <div class="header-text {showMobileStyles ? 'mb-4' : 'mb-2'}">
      Corporation Information
    </div>

    <Form
      id="corporation-profile-form"
      schema={validationSchema}
      on:submit={callback}
      bind:this={formEl}
      bind:valid
      bind:dirty
      bind:dataStore={formStore}
      bind:errorList
      bind:touchedStore={touched}
      validateOnBlur
    >
      <div class="flex flex-col w-full mt-1 {gapClass} {paddingClass}">
        <FormControl forName={corporationNameField}>
          <TextInput
            id={corporationNameField}
            name={corporationNameField}
            {...showMobileStyles
              ? {label: 'Corporation Name'}
              : {placeholder: 'Corporation Name'}}
            autocomplete="organization"
            bind:value={$entity.firstName}
            invalid={corporationNameError}
          />
        </FormControl>

        <AddressAutoComplete store={entity} {errorList} {prefix} />

        <FormControl forName={corporationPhoneNumberField}>
          <PhoneInput
            name={corporationPhoneNumberField}
            id={corporationPhoneNumberField}
            {...showMobileStyles
              ? {label: 'Phone number'}
              : {placeholder: 'Phone number'}}
            bind:value={$entity.phoneNumber}
            initialCountry={initialPhoneCountry}
            invalid={corporationPhoneNumberError}
          />
          {#if collectSmsMarketingConsent}
            <SmsMarketingConsent class="mt-3" />
          {/if}
        </FormControl>

        <div class="flex flex-col w-full gap-8 mb-2">
          <FormControl forName={corporationEinField}>
            <MaskedInput
              id={corporationEinField}
              name={corporationEinField}
              iMaskOptions={{mask: tinMask}}
              showPlaceholder={true}
              {...showMobileStyles
                ? {label: 'Employer Identification Number'}
                : {placeholder: 'Employer Identification Number'}}
              bind:value={$entity.tin}
              invalid={corporationEinError}
              inputmode="text"
              dangerousUnmask={false}
            />
          </FormControl>
          <TinBadgeWithPopover
            collectingTin={true}
            nationalId="Tax Identification Number"
            addPadding={false}
          />
        </div>
      </div>
    </Form>
  </div>
{:else}
  <EditState
    store={entity}
    editCallback={openElement}
    cardLabel="Corporation Information"
  />
{/if}

<style lang="postcss">
  .corporation-information-wrapper {
    & .header-text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #4c5f7c;
      margin-top: 1.5rem;
    }
  }
</style>
