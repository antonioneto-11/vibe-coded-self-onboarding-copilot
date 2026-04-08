<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import Form from 'Components/Common/Form/Form.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import EntityForm from 'Components/Companies/EntityForm.svelte';
  import Layout from './Layout.svelte';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import RegionSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import RadioGroup from 'Components/Common/Form/RadioGroup.svelte';
  import {currentUserId as currentUserIdStore} from 'Store/deals/SelfOnboarding/SetupsStore';
  import {
    userCompanies,
    dealSetup,
    initialSetup,
  } from 'Store/deals/SelfOnboarding/BasicInformationStore';
  import {
    createDealSetup,
    updateDealSetup,
  } from 'Utility/deals/SelfOnboarding/BasicInformation';
  import type {ValidationSchema} from 'Utility/validations/types';
  import type {
    BasicInformationSetup,
    OfferingType,
  } from 'Utility/deals/SelfOnboarding/BasicInformation';
  import type {Company} from 'Utility/companies/entity';
  import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';

  export let currentUserId: string = '';
  export let basicInformationSetup: BasicInformationSetup = initialSetup;
  export let userAccessibleCompanies: Array<Company> = [];
  export let offeringTypes: Array<OfferingType> = [];

  let formEl: SvelteComponentTyped;
  let isLoading: boolean = false;
  const currentYear: number = new Date().getFullYear();

  $: countryCode = <string>$dealSetup.address.country_abbreviate;
  let hasRegions: boolean = false;

  $: validationSchema = {
    'deal_setup.company_id': 'required|label:[issuer]',
    'deal_setup.addresses_attributes.0.country_abbreviate':
      'required|label:[country]',
    'deal_setup.addresses_attributes.0.street': 'required|label:[address]',
    'deal_setup.addresses_attributes.0.city': 'required|label:[city]',
    'deal_setup.title': 'required|label:[offering name]',
    'deal_setup.offering_type': 'required|label:[offering type]',
    ...(countryRequiresPostalCode(countryCode) && {
      'deal_setup.addresses_attributes.0.postal_code':
        'required|label:[zip/ postal code]',
    }),
    ...(hasRegions && {
      'deal_setup.addresses_attributes.0.state_abbreviate':
        'required|label:[state/ province/ region]',
    }),
  } as ValidationSchema;

  $: if ($dealSetup.address.state_abbreviate) {
    hasRegions = true;
  }

  onMount(async () => {
    userCompanies.set(userAccessibleCompanies);
    currentUserIdStore.set(currentUserId);

    if (!isEmpty()) {
      basicInformationSetup['company_name'] = $userCompanies.find(
        company => company.id === basicInformationSetup.company_id
      )?.name;
      dealSetup.updateSetup(basicInformationSetup);
    }
  });

  const isEmpty = () =>
    basicInformationSetup.id === null || basicInformationSetup.id === undefined;

  const onCountryChange = (event: CustomEvent): void => {
    formEl.resetErrors();
    countryCode = event?.detail?.countryCode;
    hasRegions = event?.detail?.hasRegions;
  };

  const onCompanySelect = async (event: CustomEvent): Promise<void> => {
    const company = $userCompanies.find(
      company => company.id === event?.detail?.value
    );
    dealSetup.updateSetup({
      company_id: company.id,
      company_name: company.name,
      address: {
        id: basicInformationSetup.address.id,
        country_abbreviate: company?.addresses?.[0]?.country_abbreviate,
        street: company?.addresses?.[0]?.street,
        address_line_2: company?.addresses?.[0]?.address_line_2,
        city: company?.addresses?.[0]?.city,
        state_abbreviate: company?.addresses?.[0]?.state_abbreviate,
        postal_code: company?.addresses?.[0]?.postal_code,
      },
    });

    formEl.resetErrors();
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleResponse = async (data: BasicInformationSetup): Promise<any> => {
    if (!isEmpty()) {
      return await updateDealSetup(data, basicInformationSetup.id);
    }

    return await createDealSetup(data);
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;

    if (event?.detail?.isValid) {
      try {
        const response = await handleResponse(event?.detail?.data);
        if (response.redirectUrl) window.location.href = response.redirectUrl;
      } catch (error) {
        alerts.add('danger', error.message, true, true);
      }
    } else {
      formEl.scrollToTop();
    }

    isLoading = false;
  };
</script>

<Layout stepNumber={1}>
  <Form
    {validationSchema}
    on:submit={onSubmit}
    groupData={true}
    returnEmptyData={false}
    bind:this={formEl}
    id="basicInformation"
  >
    <div class="card-body">
      <Select
        emitChange
        searchable
        debounceDuration={500}
        name="deal_setup.company_id"
        label="What is the full legal name of the issuer?"
        placeholder="Select company..."
        prependIcon="far fa-building"
        items={$userCompanies}
        labelField="name"
        valueField="id"
        bind:value={$dealSetup.company_id}
        bind:selectedLabel={$dealSetup.company_name}
        on:change={onCompanySelect}
      >
        <div slot="header">
          Select an issuer from the list below or <EntityForm
            forDeal
            class="btn-link p-0"
            title="create a new one."
          />
        </div>
      </Select>

      <p class="mb-2 font-weight-bold">
        What is the Issuer's registered business address?
      </p>
      <input
        type="hidden"
        name="deal_setup.addresses_attributes.0.id"
        value={$dealSetup.address.id}
      />

      <CountrySelect
        name="deal_setup.addresses_attributes.0.country_abbreviate"
        label="Country"
        labelClass="font-weight-normal"
        placeholder="Select country..."
        on:change={onCountryChange}
        bind:value={$dealSetup.address.country_abbreviate}
      />

      <Input
        type="text"
        name="deal_setup.addresses_attributes.0.street"
        label="Address Line 1"
        labelClass="font-weight-normal"
        bind:value={$dealSetup.address.street}
      />

      <Input
        type="text"
        name="deal_setup.addresses_attributes.0.address_line_2"
        label="Address Line 2"
        labelClass="font-weight-normal"
        bind:value={$dealSetup.address.address_line_2}
      />

      <Input
        type="text"
        name="deal_setup.addresses_attributes.0.city"
        label="City"
        labelClass="font-weight-normal"
        bind:value={$dealSetup.address.city}
      />

      <RegionSelect
        name="deal_setup.addresses_attributes.0.state_abbreviate"
        label="State/ Province/ Region"
        labelClass="font-weight-normal"
        placeholder="Select state/ province/ region..."
        {countryCode}
        disabled={!hasRegions}
        bind:value={$dealSetup.address.state_abbreviate}
      />

      <Input
        type="text"
        name="deal_setup.addresses_attributes.0.postal_code"
        label="Zip/ Postal Code"
        labelClass="font-weight-normal"
        bind:value={$dealSetup.address.postal_code}
      />

      <input
        type="hidden"
        name="deal_setup.addresses_attributes.0.kind"
        value="issuer_registered_business_address"
      />

      <Input
        type="text"
        name="deal_setup.title"
        label="What is the preferred name of this offering?"
        placeholder="e.g. Common Share Offering {currentYear}"
        bind:value={$dealSetup.title}
      />

      <RadioGroup
        name="deal_setup.offering_type"
        label="What kind of offering will this be?"
        items={offeringTypes}
        labelField="label"
        valueField="value"
        bind:group={$dealSetup.offering_type}
        inputLabelClass="font-weight-normal"
      />
    </div>

    <div class="card-footer text-right">
      <Button
        label="Next page"
        class="btn-primary"
        id="basicInformationSubmit"
        {isLoading}
      />
    </div>
  </Form>
</Layout>
