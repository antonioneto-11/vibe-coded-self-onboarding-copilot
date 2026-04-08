<script lang="ts">
  import {onMount} from 'svelte';
  import Tabs from 'Components/shared/Tabs/Tabs.svelte';
  import Overview from 'Components/Enterprise/Deals/views/Overview.svelte';
  import Pending from 'Components/Enterprise/Deals/views/Pending.svelte';
  import {enterpriseDealSetupsStore} from 'Store/enterpriseStore';
  import type {TabItem} from 'Types/shared/Tabs';
  import {currentEnterpriseId} from 'Store/enterpriseStore';
  import {newStyleStore} from 'Store/newStyleStore';

  export let enterpriseId: number;
  export let isUnifiedIssuerNavFlagEnabled = false;

  let pendingCount = 0;

  $: items = [
    {
      label: 'Overview',
      content: Overview,
    },
    {
      label: 'Pending',
      content: Pending,
      alertCount: pendingCount,
    },
  ] as TabItem[];

  // Svelte initializes child components before the parent, so the child's onMount
  // runs before the enterprise ID is set in the parent. To avoid fetching deals
  // before the ID is ready, keep this outside onMount.
  if (isUnifiedIssuerNavFlagEnabled) {
    newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
    currentEnterpriseId.set(enterpriseId);
  }

  onMount(async () => {
    await enterpriseDealSetupsStore.getDealSetups();

    enterpriseDealSetupsStore.subscribe(
      ({rowsCount}) => (pendingCount = rowsCount)
    );
  });
</script>

<div class:new-deals-container={$newStyleStore} data-testid="deals-container">
  {#if !$newStyleStore}
    <header data-testid="deals-header">
      <h1 class="heading">Deals</h1>
      <h2 class="description">View and manage your enterprises's deals.</h2>
    </header>
  {/if}
  <Tabs {items} />
</div>

<style lang="postcss">
  :global([data-svelte-class='Enterprise/Deals/Deals']) {
    height: 100%;
  }

  .new-deals-container {
    display: flex;
    height: 100%;
    flex-direction: column;
  }

  header > * + * {
    margin-top: 0.25rem !important;
  }

  .heading {
    color: #101828;
    font-size: 1.875rem; /* 30px */
    font-weight: 500;
    line-height: 1.2666667; /* 38 / 30 */
    margin: 0;
  }

  .description {
    color: #667085;
    font-size: 1rem; /* 16px */
    font-weight: 400;
    line-height: 1.5; /* 24 / 16 */
    margin: 0;
  }
</style>
