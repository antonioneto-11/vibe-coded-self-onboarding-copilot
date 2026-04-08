<script lang="ts">
  import Header from './Header.svelte';
  import CampaignsTable from 'Components/deals/settings/DealCampaigns/CampaignsTable.svelte';
  import type {Campaign} from 'Components/deals/settings/DealCampaigns/types.ts';
  import {formCendDateStore} from 'Store/deals/settings/DealCampaigns/formCendDateStore';
  import {formCFilingDateStore} from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';
  import {dealStore} from 'Store/deals/settings/DealCampaigns/dealStore';
  import DealCampaigns from 'Components/deals/settings/DealCampaigns/DealCampaigns.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {onMount} from 'svelte';

  export let createCampaignHref = '';
  export let campaigns: Campaign[] = [];
  export let dealId: number = 0;
  export let isFormCendDateAvailable: boolean = false;
  export let isFormCFilingDateAvailable: boolean = false;
  export let formCendDate: string = '';
  export let formCFilingDate: string = '';
  export let closingCampaignsOnly: boolean = false;
  export let dealTitle: string = '';
  export let unifiedIssuerNav: boolean = false;
  export let isMinimumRaiseAmountMet: boolean = false;

  onMount(() => {
    newStyleStore.set(unifiedIssuerNav);
    dealStore.set({
      id: dealId,
      title: dealTitle,
      isMinimumRaiseAmountMet,
    });
  });

  formCendDateStore.setFormCendDate({
    formCendDate,
    isFormCendDateAvailable,
  });
  formCFilingDateStore.setFormCFilingDate({
    formCFilingDate,
    isFormCFilingDateAvailable,
  });
</script>

{#if $newStyleStore}
  <DealCampaigns {campaigns} {closingCampaignsOnly} />
{:else}
  <section class="container content-wrapper">
    <Header {createCampaignHref} {closingCampaignsOnly} />
    <CampaignsTable rows={campaigns} {closingCampaignsOnly} />
  </section>
{/if}

<style>
  .content-wrapper {
    padding: 0.5rem 1.25rem 1.25rem;
  }
</style>
