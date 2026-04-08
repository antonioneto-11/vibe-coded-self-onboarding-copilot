<script lang="ts">
  import {onMount} from 'svelte';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import Select from 'Components/Common/FormManager/Select.svelte';
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
  import EntityForm from 'Components/Companies/EntityForm.svelte';
  import {getAllAccessibleCompanies} from 'Utility/users/companies';

  let companies = [];
  let selectedCompanyLabel: string;
  let isLoading = false;

  onMount(async () => {
    isLoading = true;

    companies = await getAllAccessibleCompanies();

    selectedCompanyLabel = companies.find(
      company => company.id === $offeringDetailsStore.company_id
    )?.name;

    isLoading = false;
  });
</script>

<Field>
  <Label slot="label" text="Issuer" />

  <div
    class="input-container"
    slot="input"
    data-testid="agreement-company-select"
  >
    <Select
      name="company_id"
      placeholder="Select company..."
      prependIcon="far fa-building"
      labelField="name"
      valueField="id"
      items={companies}
      bind:value={$offeringDetailsStore.company_id}
      bind:selectedLabel={selectedCompanyLabel}
      {isLoading}
      searchable
      emitChange
      includeBlank
      disabled={false}
      data-testid="agreement-company-select"
    >
      <div slot="header" class="text-wrap">
        Select an issuer from the list below or <EntityForm
          forDeal
          class="btn-link p-0"
          title="create a new one."
        />
      </div>
    </Select>
  </div>
</Field>

<style lang="scss">
  .input-container {
    display: flex;
    width: 50%;

    & :global(.prepend),
    & :global(.append) {
      padding: 0.5625rem 0.75rem !important;
    }
  }
</style>
