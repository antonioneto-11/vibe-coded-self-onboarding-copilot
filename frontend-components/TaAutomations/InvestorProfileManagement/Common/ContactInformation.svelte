<script lang="ts">
  import type * as yup from 'yup';

  import type {Writable} from 'svelte/store';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';

  import {tinMask as getTinMask, tinLabel} from 'Utility/commons/tinMask';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import PhoneNumber from 'Components/Common/FormManager/PhoneNumber.svelte';
  import DateField from 'Components/Common/Form/DateField.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';

  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';
  import AddressLine1Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine1.svelte';
  import AddressLine2Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine2.svelte';
  import CityWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/City.svelte';
  import PostalCodeWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/PostalCode.svelte';
  import CountryWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Country.svelte';
  import RegionWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Region.svelte';
  import {validSupportedTinCountry} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import {TIN_CONDENSED_TOOLTIP} from 'Utility/taAutomations/investorProfiles';

  export let entityStore: Writable<BaseEntity>;
  export let namePrefix: string;
  export let formId: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let schema: yup.ObjectSchema<any>;
  export let firstNameAutocomplete = 'on';
  export let lastNameAutocomplete = 'on';
  export let showPhoneNumber: boolean = true;

  export let dirty: boolean;
  export let valid: boolean;
  export let validateForm: () => Promise<void>;
  export let cleanDirty: () => void;

  $: tinMask = getTinMask($entityStore.countryCode);
</script>

<Form
  class="gap-6 flex flex-col w-full"
  id={formId}
  {schema}
  bind:valid
  bind:validateForm
  bind:dirty
  bind:cleanDirty
>
  <FormRow label="First name*">
    <Input
      type="text"
      name="{namePrefix}.firstName"
      autocomplete={firstNameAutocomplete}
      bind:value={$entityStore.firstName}
      newLayout
    />
  </FormRow>
  <FormRow label="Last name*">
    <Input
      type="text"
      name="{namePrefix}.lastName"
      autocomplete={lastNameAutocomplete}
      bind:value={$entityStore.lastName}
      newLayout
    />
  </FormRow>
  <AddressInputs
    wrapperClass="flex flex-col gap-6"
    store={entityStore}
    id="{namePrefix}."
    newLayout
    formManager
    addressLine1Wrapper={AddressLine1Wrapper}
    addressLine2Wrapper={AddressLine2Wrapper}
    cityWrapper={CityWrapper}
    postalCodeWrapper={PostalCodeWrapper}
    countryWrapper={CountryWrapper}
    regionWrapper={RegionWrapper}
    addressLine1Placeholder=""
    addressLine2Placeholder=""
    cityPlaceholder=""
    postalCodePlaceholder=""
    countryPlaceholder=""
    regionPlaceholder=""
  />
  {#if validSupportedTinCountry($entityStore.countryCode)}
    <FormRow
      label={`${tinLabel($entityStore.countryCode)}*`}
      tooltipText={TIN_CONDENSED_TOOLTIP}
    >
      <MaskedInput
        containerClass="input-group mb-2"
        labelClass="input-group-prepend input-group-text no-color"
        type="text"
        name="{namePrefix}.tin"
        iMaskOptions={{mask: tinMask}}
        bind:value={$entityStore.tin}
        inputmode="text"
      />
    </FormRow>
  {/if}
  {#if showPhoneNumber}
    <FormRow label="Phone Number*">
      <PhoneNumber
        name="{namePrefix}.phoneNumber"
        bind:value={$entityStore.phoneNumber}
        newLayout
      />
    </FormRow>
  {/if}
  <FormRow label="Date of birth*">
    <DateField
      name="{namePrefix}.dateOfBirth"
      bind:value={$entityStore.dateOfBirth}
    />
  </FormRow>
</Form>
