<script lang="ts">
  import * as yup from 'yup';
  import {writable, type Writable} from 'svelte/store';
  import {externalAccreditationVerifier} from 'Store/externalAccreditationVerifier/entity';
  import type {FieldsSetter, Obj} from '@felte/common/dist/esm/types';
  import {
    getFullInvestmentName,
    getInvestorText,
  } from 'Utility/externalAccreditationVerifier/investorProfile';
  import {FormControl} from 'Catalyst/components/FormControl';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {SelectInput} from 'Catalyst/components/SelectInput';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import CountrySelect from 'Components/Common/CountryRegionV2/CountrySelect.svelte';
  import RegionSelect from 'Components/Common/CountryRegionV2/RegionSelect.svelte';

  export let isSubmitDisabled: boolean = false;

  let errorList: Writable<Object> = writable({});

  let setFormFields: FieldsSetter<Obj, string>;

  let countryCode: string;

  const validationSchema = yup.object({
    firstName: yup.string().required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    country: yup.string().required('Country is required'),
    region: yup.string().required('Region is required'),
    credentialNumber: yup.string().required('License number is required'),
    accredited: yup.string().required('Investor accreditation is required'),
    credentialType: yup.string().required('License type is required'),
  });

  const onCountryChange = (event: CustomEvent) => {
    const {value, label} = event.detail;
    $externalAccreditationVerifier.country = label;
    countryCode = value;
    setFormFields('country', label);
  };

  const onRegionChange = (event: CustomEvent) => {
    $externalAccreditationVerifier.region = event.detail.value;
    setFormFields('region', event.detail.value);
  };

  const onCredentialTypeChange = (event: CustomEvent) => {
    const {value} = event.detail;
    $externalAccreditationVerifier.credentialType = value;
    setFormFields('credentialType', value);
  };

  const credentialTypes = [
    {label: 'Accountant', value: 'accountant'},
    {label: 'Lawyer', value: 'lawyer'},
    {label: 'Broker-dealer', value: 'broker_dealer'},
    {label: 'Investment Advisor', value: 'investment_advisor'},
  ];

  $: investorText = getInvestorText($externalAccreditationVerifier);
  $: investorNames = getFullInvestmentName($externalAccreditationVerifier);
</script>

{#if $externalAccreditationVerifier}
  <div class="text-xl font-medium text-[#677893]">
    Accredited Investor Verification
  </div>
  <div class="mt-6">
    <div class="text-[#344054] font-medium text-sm">Your information</div>

    <Form
      id="external-verifier"
      bind:errorList
      schema={validationSchema}
      on:submit
      bind:setFormFields
    >
      <div class="mt-2 space-y-2">
        <div class="flex gap-2">
          <FormControl forName="firstName" class="w-full">
            <TextInput
              name="firstName"
              placeholder="First name"
              invalid={$errorList['firstName']}
              bind:value={$externalAccreditationVerifier.firstName}
            />
          </FormControl>

          <FormControl forName="lastName" class="w-full">
            <TextInput
              name="lastName"
              placeholder="Last name"
              invalid={$errorList['lastName']}
              bind:value={$externalAccreditationVerifier.lastName}
            />
          </FormControl>
        </div>

        <FormControl forName="email">
          <TextInput
            disabled
            name="email"
            class="w-full"
            placeholder="Email"
            invalid={$errorList['email']}
            bind:value={$externalAccreditationVerifier.email}
          />
        </FormControl>

        <FormControl forName="credentialType">
          <SelectInput
            options={credentialTypes}
            name="credentialType"
            class="w-full"
            placeholder="License type"
            invalid={$errorList['credentialType']}
            on:select={onCredentialTypeChange}
          />
        </FormControl>

        <FormControl forName="credentialNumber">
          <TextInput
            name="credentialNumber"
            class="w-full"
            placeholder="License number"
            invalid={$errorList['credentialNumber']}
            bind:value={$externalAccreditationVerifier.credentialNumber}
          />
        </FormControl>

        <div class="flex gap-2">
          <FormControl forName="country" class="w-full">
            <CountrySelect
              placeholder="United States"
              invalid={$errorList['country']}
              on:select={onCountryChange}
            />
          </FormControl>

          <FormControl forName="region" class="w-full">
            <RegionSelect
              placeholder="California"
              invalid={$errorList['region']}
              {countryCode}
              on:select={onRegionChange}
            />
          </FormControl>
        </div>
      </div>

      <div class="mt-6 text-[#203049]">
        I am in good standing in the jurisdiction(s) listed above and all other
        jurisdictions in which I might hold a license. I hereby confirm that the
        {investorText}, as defined in Rule 501 of Regulation D of the Securities
        Act of 1933.
        <div class="mt-6">
          I have taken "reasonable steps" as outlined by the Securities and
          Exchange Commission in conducting this analysis.
        </div>
      </div>

      <div class="mt-6 space-y-2">
        <div data-testid="investor-name">
          I confirm that <span class="font-bold">{investorNames}</span>
        </div>
        <FormControl forName="accredited">
          <div
            class="p-4 border border-[#EAECF0] shadow-sm rounded flex items-center"
          >
            <input
              id="accredited-investor"
              type="radio"
              name="accredited"
              value="true"
              bind:group={$externalAccreditationVerifier.accredited}
            />
            <label
              for="accredited-investor"
              class="ml-2 text-sm text-[#344054] font-medium"
            >
              has been verified as an “accredited investor”
            </label>
          </div>

          <div
            class="p-4 border border-[#EAECF0] shadow-sm rounded flex items-center"
          >
            <input
              id="not-accredited-investor"
              type="radio"
              name="accredited"
              value="false"
              bind:group={$externalAccreditationVerifier.accredited}
              data-testid="investor-accreditation-checkbox"
            />
            <label
              for="not-accredited-investor"
              class="ml-2 text-sm text-[#344054] font-medium"
            >
              either can’t be verified or not sure they are “accredited”
            </label>
          </div>
        </FormControl>
      </div>
      <div class="text-center">
        <Button
          class="mt-6"
          label="Confirm & Submit"
          size="md"
          type="submit"
          disabled={isSubmitDisabled}
        />
      </div>
    </Form>
  </div>
{/if}
