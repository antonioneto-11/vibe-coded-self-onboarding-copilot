<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Field from './Field.svelte';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import PlusCircleIcon from './PlusCircleIcon.svelte';
  import AddressInputs from 'Components/Common/Form/AddressInputs.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import CreateCompanyFormModal from './CreateCompanyFormModal.svelte';
  import {companyValidationSchema} from '../validationSchemas';
  import {dealSetupStore} from 'Store/deals/setupStore';
  import {companyStore} from 'Store/deals/setup/companyStore';
  import {userCompaniesStore} from 'Store/deals/setup/userCompaniesStore';
  import type {Company} from 'Store/deals/setup/userCompaniesStore';
  import IndustrySelector from 'Components/deals/SelfOnboarding/v2/components/IndustrySelector.svelte';

  let isModalOpen: boolean = false;

  const cancel = () => {
    dealSetupStore.reset();

    window.location.href = '/';
  };

  const findCompany = (id: number) => {
    return $userCompaniesStore.find(company => company.id === id);
  };

  const onCompanyCreate = async event => {
    const company = event.detail.company;

    try {
      const response = await companyStore.createCompany(company);
      userCompaniesStore.addCompany({
        id: response.company.id,
        name: response.company.name,
        addresses: response.addresses_attributes,
        industries: response.industries,
      });

      updateCompanyDetails(response.company.id);

      alerts.add('success', response.message, true, true);
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }

    isModalOpen = false;
  };

  const updateCompanyDetails = (
    companyId: number = null,
    company: Company = null
  ) => {
    if (companyId === null && company === null) return;

    const comp = company ?? findCompany(companyId);

    const {id, name, addresses, industries} = comp;

    dealSetupStore.updateValues({
      company_id: id,
      company_name: name,
      addressLine1: addresses?.[0]?.street ?? '',
      addressLine2: addresses?.[0]?.address_line_2 ?? '',
      city: addresses?.[0]?.city ?? '',
      regionCode: addresses?.[0]?.state_abbreviate ?? '',
      countryCode: addresses?.[0]?.country_abbreviate ?? '',
      postalCode: addresses?.[0]?.postal_code ?? '',
      industries: industries,
    });
  };

  const onCompanySelect = async (event: CustomEvent) => {
    updateCompanyDetails(event?.detail?.value);
  };

  const onSubmit = async (event: CustomEvent) => {
    const company_name = findCompany(
      parseInt(event.detail.data.deal_setup.company_id)
    )?.name;

    const company = {
      id: event.detail.data.deal_setup.company_id,
      name: company_name,
      addresses: [
        {
          street: event.detail.data.deal_setup.addressLine1,
          address_line_2: event.detail.data.deal_setup.addressLine2,
          city: event.detail.data.deal_setup.city,
          state_abbreviate: event.detail.data.deal_setup.regionCode,
          country_abbreviate: event.detail.data.deal_setup.countryCode,
          postal_code: event.detail.data.deal_setup.postalCode,
        },
      ],
      industries: event.detail.data.deal_setup.industries,
    };

    updateCompanyDetails(null, company);

    dealSetupStore.updateValues({currentStep: 2});
  };
</script>

<Form schema={companyValidationSchema} id="step-1" on:submit={onSubmit}>
  <Field label="Issuer">
    <Select
      emitChange
      newLayout
      searchable
      supportAutofill
      debounceDuration={500}
      name="deal_setup.company_id"
      placeholder="Select company"
      items={$userCompaniesStore}
      labelField="name"
      valueField="id"
      bind:value={$dealSetupStore.company_id}
      bind:selectedLabel={$dealSetupStore.company_name}
      on:change={onCompanySelect}
    />
    <button
      type="button"
      class="create-company-button"
      on:click={() => (isModalOpen = true)}
    >
      <PlusCircleIcon />
      <span>Create new company</span>
    </button>
  </Field>

  <Field label="Registered business address">
    <AddressInputs
      id="deal_setup."
      store={dealSetupStore}
      newLayout
      formManager
      supportAutofill
    />
  </Field>

  <Field label="Industry details">
    <IndustrySelector
      bind:values={$dealSetupStore.industries}
      selectName="deal_setup.industries"
    />
  </Field>

  <div class="button-group">
    <Button
      colorScheme={ButtonColorScheme.GRAY}
      variant={ButtonVariant.OUTLINE}
      type="button"
      on:click={cancel}
    >
      Cancel
    </Button>
    <Button type="submit" form="step-1">Next</Button>
  </div>
</Form>

<CreateCompanyFormModal
  isOpen={isModalOpen}
  on:close={() => (isModalOpen = false)}
  on:submit={onCompanyCreate}
/>

<style lang="scss">
  .button-group {
    display: flex;
    justify-content: flex-end;
    margin: 0 1.5rem;
    padding: 2rem 0 2rem;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }
  .create-company-button {
    align-items: center;
    background: none;
    border: 0;
    color: #2e9990;
    display: flex;
    font-family: Inter, sans-serif;
    font-size: 1rem;
    line-height: 1;
    margin-top: 0.6rem !important;
    outline: 0;
    padding: 0;

    & > span {
      margin-left: 0.5rem;
      margin-top: 0.125rem;
    }
  }
</style>
