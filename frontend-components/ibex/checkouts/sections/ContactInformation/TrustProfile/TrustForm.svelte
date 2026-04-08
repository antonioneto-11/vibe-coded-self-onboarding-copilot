<script lang="ts">
  import isMobile from 'is-mobile';
  import type * as yup from 'yup';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';

  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import EditState from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditState.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import PhoneInput from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';
  import {
    embeddedWebComponent,
    webComponentRoot,
  } from 'Store/embedded/embeddedFlowStore';

  import {trustValidationSchema} from 'Utility/validations/schemas';
  import {createCollapsingElement} from 'Utility/element/collapseElement';
  import {getField} from 'Utility/validations/utils';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {ukCode} from 'Utility/commons/countries/codes';
  import {getGapClass, getPaddingClass} from 'Catalyst/components/ThemeContext';

  export let valid: boolean = false;
  export let collectSmsMarketingConsent: boolean = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = trustValidationSchema;

  let formEl;
  let formStore: Writable<Object>;
  let dirty: boolean = false;
  let errorList: Writable<Object> = writable({});

  const callback = async () => {
    if (dirty) await entity.createProfile();
  };

  const {
    elementState: formState,
    collapseElement,
    openElement,
  } = createCollapsingElement(callback);

  const prefix = 'trust.';
  const enableUkOnlyRegS = $dealFlags?.enable_uk_only_reg_s;
  const initialPhoneCountry = enableUkOnlyRegS ? ukCode : undefined;

  $: trustNameFieldData = getField(prefix, 'name', $errorList);
  $: trustPhoneNumberFieldData = getField(prefix, 'phoneNumber', $errorList);
  $: trustDateFieldData = getField(prefix, 'date', $errorList);

  $: gapClass = getGapClass();
  $: paddingClass = getPaddingClass();
  $: showMobileStyles = isMobile();
</script>

{#if $formState.open}
  <div
    class="trust-information-wrapper {showMobileStyles ? 'mb-4' : 'mb-2'}"
    data-testid="trust-information-wrapper"
    use:collapseElement={valid}
  >
    <div class="header-text {showMobileStyles ? 'mb-4' : 'mb-2'}">
      Trust Information
    </div>

    <Form
      id="trust-profile-form"
      schema={validationSchema}
      on:submit={callback}
      bind:this={formEl}
      bind:valid
      bind:dirty
      bind:dataStore={formStore}
      bind:errorList
      validateOnBlur
    >
      <div class="flex flex-col w-full mt-1 {gapClass} {paddingClass}">
        <FormControl forName={trustNameFieldData.name}>
          <TextInput
            id={trustNameFieldData.name}
            name={trustNameFieldData.name}
            {...showMobileStyles
              ? {label: 'Trust Name'}
              : {placeholder: 'Trust Name'}}
            autocomplete="organization"
            bind:value={$entity.firstName}
            invalid={trustNameFieldData.error}
          />
        </FormControl>

        <FormControl forName={trustDateFieldData.name}>
          <DateInputV2
            class={!showMobileStyles ? 'mt-2' : ''}
            id={trustDateFieldData.name}
            name={trustDateFieldData.name}
            bind:value={$entity.date}
            labelText="Trust date"
            invalid={trustDateFieldData.error}
            labelTestId="trustDate"
            rootElement={$embeddedWebComponent ? $webComponentRoot : undefined}
          />
        </FormControl>

        <AddressAutoComplete store={entity} {errorList} {prefix} />

        <FormControl forName={trustPhoneNumberFieldData.name}>
          <PhoneInput
            name={trustPhoneNumberFieldData.name}
            id={trustPhoneNumberFieldData.name}
            {...showMobileStyles
              ? {label: 'Phone number'}
              : {placeholder: 'Phone number'}}
            bind:value={$entity.phoneNumber}
            initialCountry={initialPhoneCountry}
            invalid={trustPhoneNumberFieldData.error}
          />
          {#if collectSmsMarketingConsent}
            <SmsMarketingConsent class="mt-3" />
          {/if}
        </FormControl>
      </div>
    </Form>
  </div>
{:else}
  <EditState
    store={entity}
    editCallback={openElement}
    cardLabel="Trust Information"
  />
{/if}

<style lang="postcss">
  .trust-information-wrapper {
    & .header-text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #4c5f7c;
      margin-top: 1.5rem;
    }
  }
</style>
