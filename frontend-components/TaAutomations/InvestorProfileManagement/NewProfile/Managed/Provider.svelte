<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {managedValidationSchema} from 'Utility/validations/schemas';
  import {managedProviderDetailsSchema} from 'Utility/validations/schemas';
  import {
    Provider,
    findExistingProvider,
    providerLabel,
  } from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';
  import {updateForm} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerForm';
  import {businessNumberMask} from 'Utility/commons/tinMask';
  import {TIN_CONDENSED_TOOLTIP} from 'Utility/taAutomations/investorProfiles';

  import MainFormWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/MainFormWrapper.svelte';
  import FormRow from 'Components/TaAutomations/InvestorProfileManagement/Common/FormRow.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import AddressLine1Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine1.svelte';
  import AddressLine2Wrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/AddressLine2.svelte';
  import CityWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/City.svelte';
  import PostalCodeWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/PostalCode.svelte';
  import CountryWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Country.svelte';
  import RegionWrapper from 'Components/TaAutomations/InvestorProfileManagement/Common/AddressInputWrappers/Region.svelte';

  export let valid: boolean;
  export let dirty: boolean;

  let selectorFormDirty: boolean;
  let providerFormDirty: boolean;

  let selectorFormValid: boolean;
  let providerFormValid: boolean;

  let validateSelectorForm: () => Promise<void>;
  let validateProviderForm: () => Promise<void>;

  let cleanSelectorFormDirty: () => void;
  let cleanProviderFormDirty: () => void;

  export const validateForm = () => {
    validateSelectorForm();
    validateProviderForm();
  };

  export const cleanDirty = () => {
    cleanSelectorFormDirty();
    cleanProviderFormDirty();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let setFormFields: any;
  let selectedProvider: Provider = findExistingProvider();

  const selectionList = Object.keys(Provider).map(provider => ({
    label: providerLabel[provider],
    value: provider,
  }));

  $: isOtherProvider = selectedProvider === Provider.OTHER;
  $: tinMask = businessNumberMask($entity.countryCode);

  $: valid = selectorFormValid && providerFormValid;
  $: dirty = selectorFormDirty || providerFormDirty;

  $: if (selectedProvider) {
    if (selectorFormDirty)
      updateForm({setField: setFormFields}, selectedProvider);
  }
</script>

<MainFormWrapper>
  <Form
    id="managed-provider-selector"
    class="w-full"
    schema={managedProviderDetailsSchema}
    bind:valid={selectorFormValid}
    bind:dirty={selectorFormDirty}
    bind:cleanDirty={cleanSelectorFormDirty}
    bind:validateForm={validateSelectorForm}
  >
    <FormRow label="IRA Provider*">
      <Select
        bind:value={selectedProvider}
        selectedLabel={providerLabel[selectedProvider]}
        name="details"
        labelField="label"
        valueField="value"
        items={selectionList}
      />
    </FormRow>
  </Form>

  <Form
    class="gap-6 flex flex-col w-full"
    id="managed-provider"
    schema={managedValidationSchema}
    bind:valid={providerFormValid}
    bind:dirty={providerFormDirty}
    bind:cleanDirty={cleanProviderFormDirty}
    bind:validateForm={validateProviderForm}
    bind:setFormFields
  >
    <FormRow label="IRA name*">
      <Input
        type="text"
        name="provider.firstName"
        disabled={!isOtherProvider}
        newLayout
        bind:value={$entity.firstName}
      />
    </FormRow>

    <FormRow label="Email address*">
      <Input
        type="text"
        name="provider.emailAlternate"
        disabled={!isOtherProvider}
        bind:value={$entity.emailAlternate}
        newLayout
      />
    </FormRow>

    <AddressInputs
      wrapperClass="flex flex-col gap-6"
      store={entity}
      id="provider."
      newLayout
      formManager
      disableFields={!isOtherProvider}
      displayPoBoxTooltip={false}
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

    <FormRow
      label="IRA Employer identification number*"
      tooltipText={TIN_CONDENSED_TOOLTIP}
    >
      <MaskedInput
        type="text"
        name="provider.tin"
        disabled={!isOtherProvider}
        iMaskOptions={{mask: tinMask}}
        bind:value={$entity.tin}
        inputmode="text"
      />
    </FormRow>

    <FormRow label="IRA Account number*">
      <Input
        type="text"
        name="provider.accountNumber"
        bind:value={$entity.accountNumber}
        disabled={!selectedProvider}
        newLayout
      />
    </FormRow>

    {#if selectedProvider}
      <div class="my-2">
        <Checkbox
          name="provider.confirmation"
          label="Please confirm that your provider is able to custody the shares and release funds to complete the purchase."
          bind:isChecked={$entity.confirmation}
        />
      </div>
    {/if}
  </Form>
</MainFormWrapper>
