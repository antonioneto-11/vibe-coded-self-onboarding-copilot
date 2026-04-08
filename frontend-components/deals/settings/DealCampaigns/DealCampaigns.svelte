<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import CampaignsTable from 'Components/deals/settings/DealCampaigns/CampaignsTable.svelte';
  import type {Campaign} from 'Components/deals/settings/DealCampaigns/types';
  import Container from 'Components/Common/Tabs/Container.svelte';
  import FormCEndDate from 'Components/deals/settings/DealCampaigns/FormCEndDate.svelte';
  import FormCFilingDate from 'Components/deals/settings/DealCampaigns/FormCFilingDate.svelte';
  import {
    formCendDateStore,
    isFormCEndDateChanged,
  } from 'Store/deals/settings/DealCampaigns/formCendDateStore';
  import {
    formCFilingDateStore,
    isFormCFilingDateChanged,
  } from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';
  import SaveFormCDatesButton from 'Components/deals/settings/DealCampaigns/SaveFormCDatesButton.svelte';
  import NewDealCampaign from './NewDealCampaign.svelte';

  export let campaigns: Campaign[] = [];
  export let closingCampaignsOnly: boolean = false;

  const showDatesContainer =
    $formCFilingDateStore.isFormCFilingDateAvailable ||
    $formCendDateStore.isFormCendDateAvailable;

  $: isAnyDateChanged = $isFormCEndDateChanged || $isFormCFilingDateChanged;
</script>

<div data-testid="new-deal-campaigns-page">
  <Container>
    <CatalystApp>
      <NewDealCampaign />
      {#if showDatesContainer}
        <div class="mb-4">
          <Container>
            <div class="p-2 space-y-4">
              {#if $formCendDateStore.isFormCendDateAvailable}
                <FormCEndDate />
              {/if}
              {#if $formCFilingDateStore.isFormCFilingDateAvailable}
                <FormCFilingDate />
              {/if}
            </div>
          </Container>
        </div>
      {/if}
      {#if isAnyDateChanged}
        <SaveFormCDatesButton />
      {/if}
    </CatalystApp>
    <CampaignsTable rows={campaigns} {closingCampaignsOnly} />
  </Container>
</div>
