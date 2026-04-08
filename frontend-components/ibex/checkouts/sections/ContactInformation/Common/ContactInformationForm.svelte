<script lang="ts">
  import isMobile from 'is-mobile';
  import * as yup from 'yup';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {isEqual} from 'lodash';

  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import EditState from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditState.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import PhoneInput from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import TinBadgeWithPopover from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadgeWithPopover.svelte';
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import {
    embeddedWebComponent,
    webComponentRoot,
  } from 'Store/embedded/embeddedFlowStore';

  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import {createCollapsingElement} from 'Utility/element/collapseElement';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {entityMemberSchema} from 'Utility/validations/schemas';
  import {getField, getEntityTypeData} from 'Utility/validations/utils';
  import {getTinInputData} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import {clearTinOnCountryChange} from 'Utility/checkoutFlow/contactInformation/clearTinOnCountryChange';
  import {ukCode} from 'Utility/commons/countries/codes';
  import {getGapClass} from 'Catalyst/components/ThemeContext';
  import EditTin from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditTin.svelte';
  import SmsMarketingConsent from 'Components/ibex/checkouts/sections/ContactInformation/Common/SmsMarketingConsent.svelte';

  export let id: string;
  export let deleteCallback: Function = undefined;
  export let disabled = false;
  export let displayName: string;
  export let entityStore: Writable<BaseEntity>;
  export let includeEntityTitle: boolean = false;
  export let namePrefix: string;
  export let open: boolean = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let schema: yup.ObjectSchema<any> = entityMemberSchema;
  export let includePhoneNumber: boolean = true;
  export let valid: boolean = false;
  export let collectSmsMarketingConsent: boolean = false;

  const enableUkOnlyRegS = $dealFlags?.enable_uk_only_reg_s;
  const initialPhoneCountry = enableUkOnlyRegS ? ukCode : undefined;

  $: tinInputData = getTinInputData($entityStore?.countryCode);

  let isEditingTin = !$entityStore?.tin;
  let previousCountryCode = $entityStore?.countryCode;

  $: {
    const result = clearTinOnCountryChange(
      $entityStore?.countryCode,
      previousCountryCode,
      $entityStore?.tin,
      isEditingTin
    );
    $entityStore.tin = result.tinValue;
    isEditingTin = result.isEditingTin;
    previousCountryCode = result.newPreviousCode;
  }

  const {entityType} = getEntityTypeData(namePrefix);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const validationSchema: yup.ObjectSchema<any> = yup.object({
    [entityType]: schema,
  });

  let formEl;
  let formStore: Writable<Object>;

  let dirty: boolean = false;
  const defaultValues = $entityStore;

  const removeRegionAndCountry = (entity: BaseEntity) => {
    // filter out country and fields as they are being returned
    // as codes from the backend but posted as full names
    const newEntity = {...entity};
    delete newEntity.region;
    delete newEntity.country;
    return newEntity;
  };

  const callback = async () => {
    // do a deep equality check as felte is marking fields as
    // dirty due to store binding
    if (
      !isEqual(
        removeRegionAndCountry(defaultValues),
        removeRegionAndCountry($entityStore)
      )
    ) {
      await entity.createProfile();
    }
  };

  const {
    elementState: formState,
    collapseElement,
    openElement,
  } = createCollapsingElement(callback);

  $: open = $formState.open;
  let errorList: Writable<Object> = writable({});

  $: titleFieldData = getField(namePrefix, 'title', $errorList);
  $: firstNameFieldData = getField(namePrefix, 'firstName', $errorList);
  $: lastNameFieldData = getField(namePrefix, 'lastName', $errorList);
  $: phoneNumberFieldData = getField(namePrefix, 'phoneNumber', $errorList);
  $: tinFieldData = getField(namePrefix, 'tin', $errorList);
  $: dateOfBirthFieldData = getField(namePrefix, 'dateOfBirth', $errorList);

  $: gapClass = getGapClass();
  $: showMobileStyles = isMobile();
</script>

{#if $formState.open}
  <div
    class="contact-information-wrapper mt-4 mb-4 {gapClass}"
    use:collapseElement={valid}
    data-testid="contact-information-form"
  >
    <div class="header-text {showMobileStyles ? '' : 'mb-3'}">
      {displayName}
    </div>

    <Form
      {id}
      schema={validationSchema}
      on:submit={callback}
      bind:this={formEl}
      bind:valid
      bind:dirty
      bind:dataStore={formStore}
      bind:errorList
    >
      <div class="flex flex-col w-full {gapClass}">
        {#if includeEntityTitle}
          <FormControl forName={titleFieldData.name}>
            <TextInput
              id={titleFieldData.name}
              type="text"
              {...showMobileStyles
                ? {label: 'Title or Position'}
                : {placeholder: 'Title or Position'}}
              name={titleFieldData.name}
              bind:value={$entityStore.title}
              autocomplete="organization-title"
              invalid={titleFieldData.error}
              {disabled}
            />
          </FormControl>
        {/if}

        <slot name="name-form">
          <FormControl forName={firstNameFieldData.name}>
            <TextInput
              id={firstNameFieldData.name}
              type="text"
              {...showMobileStyles
                ? {label: 'First Name'}
                : {placeholder: 'First Name'}}
              name={firstNameFieldData.name}
              bind:value={$entityStore.firstName}
              autocomplete="given-name"
              invalid={firstNameFieldData.error}
              {disabled}
            />
          </FormControl>

          <FormControl forName={lastNameFieldData.name}>
            <TextInput
              id={lastNameFieldData.name}
              type="text"
              {...showMobileStyles
                ? {label: 'Last Name'}
                : {placeholder: 'Last Name'}}
              name={lastNameFieldData.name}
              bind:value={$entityStore.lastName}
              autocomplete="family-name"
              invalid={lastNameFieldData.error}
              {disabled}
            />
          </FormControl>
        </slot>

        <AddressAutoComplete
          store={entityStore}
          {errorList}
          prefix={namePrefix}
          disableFields={disabled}
        />

        {#if includePhoneNumber}
          <FormControl forName={phoneNumberFieldData.name}>
            <PhoneInput
              name={phoneNumberFieldData.name}
              id={phoneNumberFieldData.name}
              {...showMobileStyles
                ? {label: 'Phone number'}
                : {placeholder: 'Phone number'}}
              bind:value={$entityStore.phoneNumber}
              initialCountry={initialPhoneCountry}
              autocomplete="tel"
              invalid={phoneNumberFieldData.error}
              {disabled}
            />
            {#if collectSmsMarketingConsent}
              <SmsMarketingConsent class="mt-3" {disabled} />
            {/if}
          </FormControl>
        {/if}

        <FormControl forName={dateOfBirthFieldData.name}>
          <DateInputV2
            class={!showMobileStyles && includePhoneNumber ? 'mt-2' : ''}
            id={dateOfBirthFieldData.name}
            name={dateOfBirthFieldData.name}
            bind:value={$entityStore.dateOfBirth}
            labelText="Date of birth"
            invalid={dateOfBirthFieldData.error}
            labelTestId="dateOfBirth"
            {disabled}
            rootElement={$embeddedWebComponent ? $webComponentRoot : undefined}
          />
        </FormControl>

        {#if tinInputData.collectingTin}
          <EditTin
            name={tinFieldData.name}
            bind:value={$entityStore.tin}
            {tinInputData}
            prefix={namePrefix}
            error={tinFieldData.error}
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
    </Form>
  </div>
{:else}
  <EditState
    store={entityStore}
    editCallback={openElement}
    cardLabel={displayName}
    {deleteCallback}
  />
{/if}

<style lang="postcss">
  .contact-information-wrapper {
    & .header-text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--palettes-neutral-775, #344054);
      margin-bottom: 2rem;
    }

    & :global(.input-group) {
      & :global(.input-group-text) {
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #fff)
        );
        padding: 0 0.9rem;
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-575, #667085)
        );
        font-size: 1rem;
        border-radius: 4px 0px 0px 4px;
      }
    }

    & :global(.newLayout label) {
      font-weight: normal;
    }
  }
</style>
