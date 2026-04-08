<script lang="ts">
  import isMobile from 'is-mobile';
  import {isEmpty} from 'lodash';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import PhoneInputV2 from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import TinBadgeWithPopover from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadgeWithPopover.svelte';
  import UnsupportedRegionRedirect from 'Components/ibex/checkouts/common/UnsupportedRegionRedirect.svelte';
  import {loading} from 'Store/loadingStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import type {Entity} from 'Store/investorProfile/entityStore';
  import {entityMemberSchema} from 'Utility/validations/schemas';
  import {getTinInputData} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import {clearTinOnCountryChange} from 'Utility/checkoutFlow/contactInformation/clearTinOnCountryChange';
  import {
    embeddedWebComponent,
    webComponentRoot,
  } from 'Store/embedded/embeddedFlowStore';
  import {getGapClass} from 'Catalyst/components/ThemeContext';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import EditTin from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditTin.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  export let formId: string;
  export let store: Writable<Entity>;
  export let callback: () => Promise<boolean> = undefined;
  export let submitButtonLabel: string = 'Continue';
  export let initialPhoneCountry: string = 'US';
  export let collectSmsMarketingConsent: boolean = false;

  let errorList: Writable<Object> = writable({});
  let touched: Writable<{tin?: boolean; dateOfBirth?: boolean}> = writable({});
  let isValid: boolean = false;
  let isLoading: boolean = false;
  let isEditingTin = !$store?.tin;
  let previousCountryCode = $store?.countryCode;

  $store.email = $userEmail;

  $: tinInputData = getTinInputData($store?.countryCode);

  $: {
    const result = clearTinOnCountryChange(
      $store?.countryCode,
      previousCountryCode,
      $store?.tin,
      isEditingTin
    );
    $store.tin = result.tinValue;
    isEditingTin = result.isEditingTin;
    previousCountryCode = result.newPreviousCode;
  }

  const onSubmit = async (): Promise<void> => {
    isLoading = true;
    if (isValid) {
      $store.usAccreditedCategory = isEmpty($store.usAccreditedCategory)
        ? null
        : $store.usAccreditedCategory;
      $store.caAccreditedCategory = isEmpty($store.caAccreditedCategory)
        ? null
        : $store.caAccreditedCategory;
      loading.set(true);

      await callback();
      loading.set(false);
    } else {
      loading.set(false);
    }
    isLoading = false;
  };

  $: gapClass = getGapClass();
  $: showMobileStyles = isMobile();
</script>

<Form
  id={formId}
  validateOnBlur
  schema={entityMemberSchema}
  bind:errorList
  bind:valid={isValid}
  bind:dataStore={store}
  bind:touchedStore={touched}
  on:submit={onSubmit}
  class="mb-0"
>
  <div
    class="flex flex-col w-full {showMobileStyles ? 'mb-8' : 'mb-4'} {gapClass}"
  >
    <slot name="name-form">
      <FormControl forName="firstName">
        <TextInput
          id="firstName"
          name="firstName"
          {...showMobileStyles
            ? {label: 'First Name'}
            : {placeholder: 'First Name'}}
          invalid={$errorList['firstName']}
          bind:value={$store.firstName}
        />
      </FormControl>

      <FormControl forName="lastName">
        <TextInput
          id="lastName"
          name="lastName"
          {...showMobileStyles
            ? {label: 'Last Name'}
            : {placeholder: 'Last Name'}}
          invalid={$errorList['lastName']}
          bind:value={$store.lastName}
        />
      </FormControl>
    </slot>

    <AddressAutoComplete {errorList} {store} />

    <FormControl forName="phoneNumber">
      <PhoneInputV2
        id="phoneNumber"
        name="phoneNumber"
        {...showMobileStyles
          ? {label: 'Phone number'}
          : {placeholder: 'Phone number'}}
        bind:value={$store.phoneNumber}
        initialCountry={initialPhoneCountry}
        invalid={$errorList['phoneNumber']}
      />
      {#if collectSmsMarketingConsent}
        <SmsMarketingConsent class="mt-3" />
      {/if}
    </FormControl>

    <FormControl forName="dateOfBirth">
      <DateInputV2
        class={!showMobileStyles ? 'mt-2' : ''}
        id="dateOfBirth"
        name="dateOfBirth"
        labelText="Date of birth"
        invalid={$errorList['dateOfBirth']}
        labelTestId="dateOfBirth"
        bind:value={$store.dateOfBirth}
        rootElement={$embeddedWebComponent ? $webComponentRoot : undefined}
      />
    </FormControl>

    {#if tinInputData.collectingTin}
      <EditTin
        name="tin"
        bind:value={$store.tin}
        {tinInputData}
        error={$errorList['tin']}
        bind:isEditingTin
      />
      <div class="flex flex-col w-full mb-2">
        <TinBadgeWithPopover
          collectingTin={tinInputData.collectingTin}
          nationalId={tinInputData.nationalId}
          addPadding={false}
        />
      </div>
    {/if}
  </div>
  <input type="hidden" name="email" value={$store.email} />

  <LocalAlert marginTop="1rem" marginBottom="1.5rem" />

  <slot name="submit-button">
    <CatalystStyleOverwrite>
      <UnsupportedRegionRedirect>
        <Button
          slot="submit-button"
          label={submitButtonLabel}
          class="w-full {showMobileStyles ? '' : 'mb-2'}"
          id={`${formId}-submit`}
          disabled={isLoading || !isValid}
          on:click={onSubmit}
          type="submit"
        />
      </UnsupportedRegionRedirect>
    </CatalystStyleOverwrite>
  </slot>
</Form>
