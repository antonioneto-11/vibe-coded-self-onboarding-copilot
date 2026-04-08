<script lang="ts">
  import {onMount} from 'svelte';
  import StatusBadge from 'Components/deals/investors/BackgroundChecks/StatusBadge.svelte';
  import AlloyCheck from 'Components/deals/investors/BackgroundChecks/AlloyCheck.svelte';
  import EntityCardHeader from 'Components/deals/investors/BackgroundChecks/EntityCardHeader.svelte';
  import {
    dealId as dealIdStore,
    investorId as investorIdStore,
    openSearchEntityId,
    modalOptionStore,
    searchEntityReview as searchEntityReviewStore,
  } from 'Store/deals/investors/BackgroundChecksStore';
  import type {SearchEntity} from 'Store/deals/investors/BackgroundChecksStore';
  import {searchEntityStatusMap} from 'Utility/deals/investors/searchEntity';

  export let searchEntities: Array<SearchEntity> = [];
  export let searchEntityReview: boolean;
  export let dealId: number;
  export let investorId: number;

  onMount(() => {
    dealIdStore.set(dealId);
    investorIdStore.set(investorId);
    searchEntityReviewStore.set(searchEntityReview);
  });
</script>

<div class="search-entity-cards-container">
  {#each searchEntities as searchEntity}
    <div class="search-entity-card" data-testid="search-entity-card">
      <EntityCardHeader {searchEntity} />
      <div
        class="search-entity-card-status-bar d-flex flex-column align-items-start flex-sm-row align-items-sm-center align-self-sm-stretch"
        data-testid="alloy-check-section"
      >
        <StatusBadge
          text={searchEntityStatusMap[searchEntity.status].title}
          color={searchEntityStatusMap[searchEntity.status].color}
        />
        <AlloyCheck {searchEntity} />
      </div>
    </div>
  {/each}
</div>
{#if $openSearchEntityId !== null}
  <svelte:component
    this={$modalOptionStore}
    isOpen={$openSearchEntityId !== null}
    close={() => openSearchEntityId.close()}
  />
{/if}

<style lang="scss">
  .search-entity-cards-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .search-entity-card {
    display: flex;
    padding: 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;

    border-radius: 1rem;
    border: 1px solid #eaecf0;
    background: #fdfdfc;

    & .search-entity-card-status-bar {
      gap: 0.25rem;
    }
  }
</style>
