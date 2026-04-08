<script lang="ts">
  import isEmpty from 'lodash/isEmpty';
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';
  import type {Writable} from 'svelte/store';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import PhoneInput from 'Components/Common/Form/PhoneInput.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import DateField from 'Components/Common/Form/DateField.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import TinWrapper from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinWrapper.svelte';
  import UnsupportedRegionText from 'Components/ibex/checkouts/sections/ContactInformation/Common/UnsupportedRegionText.svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {clearTinOnCountryChange} from 'Utility/checkoutFlow/contactInformation/clearTinOnCountryChange';
  import errors from 'Store/FormValidationStore';
  import {loading} from 'Store/loadingStore';
  import type {Entity} from 'Store/investorProfile/entityStore';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    duplicateProfileDetected,
    selectedProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {isCountryBlocked} from 'Utility/checkoutFlow/contactInformation/regionBlocks';
  import {checkValidation} from 'Utility/investorCheckout/contactInformation';
  import {ukCode} from 'Utility/commons/countries/codes';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {getElementById} from 'Utility/document';
  import UnsupportedRegionRedirect from '../../common/UnsupportedRegionRedirect.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';

  export let formId: string;
  export let store: Writable<Entity>;
  export let validationSchema: ValidationSchema;
  export let submitButtonLabel: string = 'Submit';
  export let callback: () => Promise<boolean> = undefined;
  export let continueArrow: boolean = false;
  export let showTinInput: boolean = true;
  export let showBadge: boolean = true;
  export let collectSmsMarketingConsent: boolean = false;
  let formEl: SvelteComponentTyped;
  let isLoading: boolean = false;
  let disableSubmit: boolean = true;
  let formInputs: {[key: string]: number} = {};

  const enableUkOnlyRegS = $dealFlags?.enable_uk_only_reg_s;
  const initialPhoneCountry = enableUkOnlyRegS ? ukCode : undefined;

  $: countryCode = $store?.countryCode;
  $: $store.email = $investor?.user?.email;

  let previousCountryCode = $store?.countryCode;
  let isEditingTin = !$store?.tin;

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

  $: ({blocked: isRegionBlock} = isCountryBlocked(countryCode));

  $: disableSubmit =
    isRegionBlock ||
    $duplicateProfileDetected ||
    Object.values($errors).some(err => err.error) ||
    !checkValidation(validationSchema, $store, {
      isSecondary: false,
      existingProfile: !!$selectedProfileId,
    });

  export const scrollToTop = (): void => {
    formEl.scrollToTop();
  };

  onMount(() => {
    formEl.resetErrors();
    createInputsObject();
    $store.email = $userEmail;
  });

  const createInputsObject = (): void => {
    const form = getElementById(formId) as HTMLFormElement;
    const formElements = form.elements;

    Array.from(formElements).forEach((element: HTMLInputElement, idx) => {
      if (element.name) {
        formInputs = {...formInputs, [element.name]: idx};
      }
    });
  };

  const scrollToInputError = (): void => {
    const formErrors = Object.entries($errors)
      .filter(item => item[1].error)
      .map(err => err[0]);

    const [nextError] = formErrors.sort((a, b) =>
      formInputs[a] > formInputs[b] ? 1 : -1
    );

    const inputTarget = getElementById(nextError);
    inputTarget?.scrollIntoView({block: 'center', behavior: 'smooth'});
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;
    if (event?.detail?.isValid) {
      isEditingTin = false;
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
      scrollToInputError();
      loading.set(false);
    }
    isLoading = false;
  };
</script>

<div class="investor-profile-form">
  <Form
    id={formId}
    {validationSchema}
    on:submit={onSubmit}
    returnEmptyData={false}
    bind:this={formEl}
    validateOnBlur
    validateOnInput={false}
  >
    <div class="form-group">
      {#if showTinInput}
        <div class="line-separator" data-testId="line-separator" />
      {/if}
      <slot name="name-form">
        <div class="d-flex name-fields">
          <Input
            type="text"
            name="firstName"
            placeholder="Legal first name *"
            autocomplete="given-name"
            bind:value={$store.firstName}
            newLayout
            containerClass="flex-grow-1 form-group"
          />

          <Input
            type="text"
            name="lastName"
            placeholder="Legal last name *"
            autocomplete="family-name"
            bind:value={$store.lastName}
            newLayout
            containerClass="flex-grow-1 form-group"
          />
        </div>
      </slot>
      <AddressInputs {store} newLayout>
        <div slot="countryAlert">
          <UnsupportedRegionText {countryCode} />
        </div>
      </AddressInputs>
    </div>

    <div class="form-group second-form-container">
      <div class="form-group">
        <PhoneInput
          name="phoneNumber"
          placeholder="Phone number *"
          bind:value={$store.phoneNumber}
          newLayout
          initialCountry={initialPhoneCountry}
        />
        {#if collectSmsMarketingConsent}
          <SmsMarketingConsent class="mb-3" />
        {/if}
        <div class="custom-input-group">
          <DateField
            name="dateOfBirth"
            bind:value={$store.dateOfBirth}
            label="Date of birth *"
            autocomplete="bday"
          />
        </div>
      </div>

      {#if showTinInput}
        <div class="form-group mt-0">
          <slot name="tin-form">
            <TinWrapper
              {countryCode}
              name="tin"
              bind:tin={$store.tin}
              containerClass="input-group mb-2"
              labelClass="input-group-prepend input-group-text no-color"
              bind:isEditingTin
              newLayout
              {showBadge}
              usingFormManager={false}
            />
          </slot>
        </div>
      {/if}
    </div>
    <input type="hidden" name="email" value={$store.email} />

    <slot name="localAlert" />

    <slot name="submit-button">
      <UnsupportedRegionRedirect>
        <Button
          slot="submit-button"
          label={submitButtonLabel}
          class={`btn btn-primary btn-lg btn-block my-1 submit-button ${
            disableSubmit ? 'disabled' : ''
          }`}
          id={`${formId}-submit`}
          slotPosition="right"
          disabled={disableSubmit}
          {isLoading}
        >
          {#if continueArrow}
            <RightArrow />
          {/if}
        </Button>
      </UnsupportedRegionRedirect>
    </slot>
  </Form>
</div>

<style lang="postcss">
  .form-group {
    margin-bottom: 0.375rem;
  }

  .custom-input-group {
    & > :global(.input-group) {
      & :global(input) {
        box-sizing: border-box;
        padding: 0.625rem 0.875rem;
        gap: 0.5rem;
        height: 2.75rem;
        background: #ffffff;
        border: 0.065rem solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
        border-radius: 0.25rem;
        align-self: stretch;
      }
      & :global(.input-group-prepend) {
        border: 1px solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid #d9d9d9;
        color: #667085;
        font-size: 1rem;
        border-radius: 0.25rem 0 0 0.25rem;
      }
      & :global(.input-date-birth) {
        border: 1px solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid #d9d9d9;
        font-size: 1rem;
        border-radius: 0 0.25rem 0.25rem 0;
      }
    }
  }

  .investor-profile-form {
    & .name-fields {
      gap: 0.5rem;
    }

    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }

    & :global(.no-color) {
      background-color: white;
      color: #667085;
    }

    & > :global(form) {
      scroll-margin: 11rem;

      & > :global(.form-group) {
        margin-bottom: 0rem;
      }
    }
  }

  .line-separator {
    margin: 0 0 1rem;
    border-top: 1px solid #e5e5e5;
    width: 100%;
  }
</style>
