<script lang="ts">
  import {onMount} from 'svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import EntityForm from 'Components/Companies/EntityForm.svelte';
  import {alerts} from 'Store/globalStore';
  import {updateAgreement} from 'Utility/deals/agreements/EditAgreement';
  import type {
    Deal,
    IssuerExchange,
    IssuerType,
  } from 'Utility/deals/agreements/EditAgreement';
  import type {ValidationSchema} from 'Utility/validations/types';
  import type {Company} from 'Utility/companies/entity';

  export let deal: Deal = {};
  export let companies: Array<Company> = [];
  export let issuerTypeOptions: Array<IssuerType> = [];
  export let exchangeOptions: Array<IssuerExchange> = [];
  export let isSubdomainInUse: boolean = false;

  let selectedCompanyLabel: string = companies.find(
    company => company.id === deal.company_id
  )?.name;
  let selectedTypeLabel: string = issuerTypeOptions.find(
    type => type.value === deal.type_of_issuer
  )?.label;
  let selectedExchangeLabel: string = exchangeOptions.find(
    exchange => exchange.value === deal.issuer_exchange
  )?.label;
  let showExchange: boolean = false;
  const privateIssuer: HTMLElement =
    document.querySelector('.js-private-issuer');

  const validationSchema: ValidationSchema = {
    company_id: 'required|label:[issuer]',
  };

  type BodyParams = {
    deal: {[name: string]: string};
  };

  $: isPublicIssuer = deal.type_of_issuer === 'Public Issuer';

  const submitForm = async (event: CustomEvent): Promise<void> => {
    const body: BodyParams = {
      deal: {
        [event?.detail?.name]: event?.detail?.value,
      },
    };
    try {
      const response = await updateAgreement(body, deal.id);
      if (response) {
        toggleClasses();
        alerts.add('success', response.message);
      }
    } catch (error) {
      alerts.add('danger', error.message);
    }
  };

  const toggleClasses = (): void => {
    showExchange = isPublicIssuer;
    privateIssuer.classList.toggle('invisible', isPublicIssuer);
  };

  onMount(() => {
    toggleClasses();
  });
</script>

<Form {validationSchema} class="mb-3" id="issuerForm">
  <div class="form-group form-row mb-0" class:mb-2={isSubdomainInUse}>
    <label class="col-sm-4 col-form-label" for="company_id">Issuer</label>
    <div class="col-sm-8">
      <Select
        emitChange
        searchable
        debounceDuration={500}
        name="company_id"
        placeholder="Select company..."
        prependIcon="far fa-building"
        items={companies}
        labelField="name"
        valueField="id"
        bind:value={deal.company_id}
        bind:selectedLabel={selectedCompanyLabel}
        on:change={submitForm}
        disabled={isSubdomainInUse}
      >
        <div slot="header">
          Select an issuer from the list below or <EntityForm
            forDeal
            class="btn-link p-0"
            title="create a new one."
          />
        </div>
      </Select>

      {#if isSubdomainInUse}
        <small class="text-danger" data-testid="subdomain-in-use-error">
          Please switch the sub domain for this deal before changing Issuers
        </small>
      {/if}
    </div>
  </div>

  <div class="form-group form-row mb-0">
    <label class="col-sm-4 col-form-label" for="type_of_issuer">Type</label>
    <div class="col-sm-8">
      <Select
        emitChange
        includeBlank
        prompt="Select type"
        name="type_of_issuer"
        placeholder="Select type..."
        items={issuerTypeOptions}
        labelField="label"
        valueField="value"
        bind:value={deal.type_of_issuer}
        bind:selectedLabel={selectedTypeLabel}
        on:change={submitForm}
      />
    </div>
  </div>

  {#if showExchange}
    <div class="form-group form-row mb-0">
      <label class="col-sm-4 col-form-label" for="issuer_exchange"
        >Exchange</label
      >
      <div class="col-sm-8">
        <Select
          emitChange
          name="issuer_exchange"
          placeholder="Select type..."
          items={exchangeOptions}
          labelField="label"
          valueField="value"
          bind:value={deal.issuer_exchange}
          bind:selectedLabel={selectedExchangeLabel}
          on:change={submitForm}
        />
      </div>
    </div>
  {/if}
</Form>
