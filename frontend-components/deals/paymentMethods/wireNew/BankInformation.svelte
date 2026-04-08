<script lang="ts">
  import * as yup from 'yup';
  import type {FieldsSetter, Obj} from '@felte/common/dist/esm/types';
  import {createEventDispatcher} from 'svelte';

  import {activeTabStore, descriptionStore} from 'Store/wireNewStore';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import InputField from 'Components/deals/paymentMethods/wireNew/locals/InputField.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import ProvinceSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import {
    launchChecklistStore,
    PaymentsStepName,
    SectionName,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';

  const validationSchema = yup.object().shape({
    bankName: yup.string().required().label('Beneficiary Bank Name'),
    bankAddress: yup.string().required().label('Street Address'),
    bankPostalCode: yup.string().required().label('Postal/Zip Code'),
    bankCountryAbbreviate: yup.string().required().label('Country'),
    bankProvinceAbbreviate: yup.string().required().label('Province/State'),
    bankCity: yup.string().required().label('City'),
    bankSwiftCode: yup.string().required().label('SWIFT Code/IBAN'),
  });

  let isValid = false;
  export let forSideNav: boolean = false;

  $: countryCode = $descriptionStore.bankCountryAbbreviate;
  let hasRegions = false;

  $: if ($descriptionStore.bankProvinceAbbreviate) {
    hasRegions = true;
  }

  const onChangeCountry = (event: CustomEvent) => {
    countryCode = event?.detail?.countryCode;
    hasRegions = event?.detail?.hasRegions;
  };

  const onSubmit = async () => {
    if (!isValid) return;

    if (forSideNav) {
      await descriptionStore.submit();
      launchChecklistStore.updateProgress(
        SectionName.PAYMENTS,
        PaymentsStepName.BANK_INFORMATION,
        true
      );
    } else {
      activeTabStore.activateBeneficiaryInformation();
    }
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
  id="bank-information-form"
>
  <div class="row">
    <div class="col">
      <InputField
        name="bankName"
        label="Beneficiary Bank Name"
        placeholder="Beneficiary Bank Name"
        bind:value={$descriptionStore.bankName}
      />
    </div>
  </div>

  <div class="row">
    <div class="col">
      <p class="mb-2 font-weight-bold">Beneficiary Bank Address</p>
      <InputField
        name="bankAddress"
        label="Street Address"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.bankAddress}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <InputField
        name="bankUnitNumber"
        label="Unit Number"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.bankUnitNumber}
        placeholder="Optional"
      />
    </div>
    <div class="col-md-6">
      <InputField
        name="bankPostalCode"
        label="Postal/Zip Code"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.bankPostalCode}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <CountrySelect
        name="bankCountryAbbreviate"
        label="Country"
        labelClass="font-weight-normal"
        placeholder="Select country..."
        bind:value={$descriptionStore.bankCountryAbbreviate}
        on:change={onChangeCountry}
        {formManager}
      />
    </div>
    <div class="col-md-6">
      <ProvinceSelect
        name="bankProvinceAbbreviate"
        label="Province/State"
        labelClass="font-weight-normal"
        placeholder="Select Province/State..."
        {countryCode}
        disabled={!hasRegions}
        bind:value={$descriptionStore.bankProvinceAbbreviate}
        {formManager}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <InputField
        name="bankCity"
        label="City"
        labelClass="font-weight-normal"
        bind:value={$descriptionStore.bankCity}
      />
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <InputField
        name="bankRoutingNumber"
        label="Routing/Transit Number"
        bind:value={$descriptionStore.bankRoutingNumber}
        type="number"
        placeholder="Optional"
      />
    </div>
    <div class="col-md-6 mt-auto">
      <InputField
        name="bankSwiftCode"
        label="SWIFT Code/IBAN"
        bind:value={$descriptionStore.bankSwiftCode}
      />
    </div>
  </div>

  {#if !forSideNav}
    <div class="row text-right">
      <div class="col">
        <Button
          label="Continue"
          class="btn btn-primary"
          id="bankInformationButton"
        />
      </div>
    </div>
  {/if}
</Form>
