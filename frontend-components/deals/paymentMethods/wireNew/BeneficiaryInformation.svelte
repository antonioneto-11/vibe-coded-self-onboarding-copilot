<script lang="ts">
  import * as yup from 'yup';
  import {createEventDispatcher} from 'svelte';
  import type {FieldsSetter, Obj} from '@felte/common/dist/esm/types';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import InputField from 'Components/deals/paymentMethods/wireNew/locals/InputField.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import ProvinceSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';

  import {activeTabStore, descriptionStore} from 'Store/wireNewStore';
  import {
    launchChecklistStore,
    PaymentsStepName,
    SectionName,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';

  const validationSchema = yup.object().shape({
    beneficiaryName: yup.string().required().label('Beneficiary Name'),
    beneficiaryAccountNumber: yup
      .string()
      .required()
      .label('Beneficiary Account Number'),
    beneficiaryAddress: yup.string().required().label('Street Address'),
    beneficiaryPostalCode: yup.string().required().label('Postal Code'),
    beneficiaryCountryAbbreviate: yup.string().required().label('Country'),
    beneficiaryProvinceAbbreviate: yup
      .string()
      .required()
      .label('Province/State'),
    beneficiaryCity: yup.string().required().label('City'),
  });

  let isValid = false;
  export let forSideNav: boolean = false;

  $: countryCode = $descriptionStore.beneficiaryCountryAbbreviate;
  let hasRegions = false;

  $: if ($descriptionStore.beneficiaryProvinceAbbreviate) {
    hasRegions = true;
  }

  const onChangeCountry = (event: CustomEvent) => {
    countryCode = event?.detail?.countryCode;
    hasRegions = event?.detail?.hasRegions;
  };

  const onSubmit = async () => {
    if (!isValid) return;

    if (forSideNav) {
      launchChecklistStore.updateProgress(
        SectionName.PAYMENTS,
        PaymentsStepName.BENEFICIARY_INFORMATION,
        true
      );
    } else {
      descriptionStore.setCountryProvinceNames();
    }

    await descriptionStore.submit();
  };

  const dispatch = createEventDispatcher();
  const handleInput = () => {
    dispatch('input', {isValid: isValid});
  };

  const formManager: boolean = true;
  let setFormFields: FieldsSetter<Obj, string>;
  $: if (setFormFields && $descriptionStore) {
    for (const field in $descriptionStore) {
      const value = $descriptionStore[field];
      setFormFields(field, value);
    }
  }
</script>

<Form
  schema={validationSchema}
  bind:valid={isValid}
  bind:setFormFields
  class="col-md-8"
  on:submit={onSubmit}
  on:input={handleInput}
  id="beneficiary-information-form"
>
  <div class="row">
    <div class="col-md-6">
      <InputField
        name="beneficiaryName"
        label="Beneficiary Name"
        bind:value={$descriptionStore.beneficiaryName}
      />
    </div>
    <div class="col-md-6">
      <InputField
        name="beneficiaryAccountNumber"
        label="Beneficiary Account Number"
        bind:value={$descriptionStore.beneficiaryAccountNumber}
      />
    </div>
  </div>

  <div class="row">
    <div class="col">
      <p class="mb-2 font-weight-bold">Beneficiary Address</p>
      <InputField
        name="beneficiaryAddress"
        label="Street Address"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.beneficiaryAddress}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <InputField
        name="beneficiaryUnitNumber"
        label="Unit Number"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.beneficiaryUnitNumber}
        placeholder="Optional"
      />
    </div>
    <div class="col-md-6">
      <InputField
        name="beneficiaryPostalCode"
        label="Postal/Zip Code"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.beneficiaryPostalCode}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <CountrySelect
        name="beneficiaryCountryAbbreviate"
        label="Country"
        labelClass="font-weight-normal"
        placeholder="Select Country..."
        bind:value={$descriptionStore.beneficiaryCountryAbbreviate}
        on:change={onChangeCountry}
        {formManager}
      />
    </div>
    <div class="col-md-6">
      <ProvinceSelect
        name="beneficiaryProvinceAbbreviate"
        label="Province/State"
        labelClass="font-weight-normal"
        placeholder="Select Province/State..."
        {countryCode}
        disabled={!hasRegions}
        bind:value={$descriptionStore.beneficiaryProvinceAbbreviate}
        {formManager}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <InputField
        name="beneficiaryCity"
        label="City"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.beneficiaryCity}
      />
    </div>
  </div>

  {#if !forSideNav}
    <div class="row text-right">
      <div class="col">
        <button
          type="button"
          class="btn btn-link"
          data-testid="button-beneficiaryInformationPreviousButton"
          on:click={activeTabStore.activateBankInformation}
        >
          Previous
        </button>
        <Button
          label="Save"
          class="btn btn-primary"
          id="beneficiaryInformationButton"
        />
      </div>
    </div>
  {/if}
</Form>
