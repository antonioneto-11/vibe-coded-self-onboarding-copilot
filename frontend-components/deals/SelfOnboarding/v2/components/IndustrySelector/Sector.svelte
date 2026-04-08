<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import GICS from 'gics';
  import IndustryGroup from 'Components/deals/SelfOnboarding/v2/components/IndustrySelector/IndustryGroup.svelte';
  import {
    getIndustriesAndSubIndustries,
    matchesSearch,
  } from 'Utility/deals/SelfOnboarding/v2/industrySelectorUtility';
  import type {Item} from 'Utility/deals/SelfOnboarding/v2/industrySelectorUtility';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';

  export let sector: Item;
  export let isLast: boolean;
  export let searchString: string;
  export let values: Array<string> = [];

  let isOpen: boolean = false;

  const dispatchEvent = createEventDispatcher();
  const children: Item[] = new GICS(sector.code).children;

  const openClose = (): void => {
    if (alwaysOpen) return;

    isOpen = !isOpen;
  };

  const childrenMatchSearch = (): boolean => {
    if (!searchString) return false;

    return children.some(
      child =>
        matchesSearch(child, searchString) ||
        getIndustriesAndSubIndustries(child).some(grandChild =>
          matchesSearch(grandChild, searchString)
        )
    );
  };

  const handleSelect = (event: CustomEvent): void => {
    dispatchEvent('select', event.detail);
  };

  $: sectorMatchesSearch =
    matchesSearch(sector, searchString) || childrenMatchSearch();

  $: alwaysOpen = searchString && sectorMatchesSearch;
  $: showSector = !searchString || sectorMatchesSearch;
</script>

{#if showSector}
  <li
    class="sector"
    class:no-bottom-border={isLast}
    on:click={openClose}
    data-testid="sector"
  >
    <span class="sector-name">{sector.name}</span>
    <div
      class="arrow"
      class:arrow-open={isOpen && !alwaysOpen}
      class:openable={!alwaysOpen}
      data-testid="open-sector-arrow"
    >
      <ArrowDown />
    </div>
  </li>
  {#if isOpen || alwaysOpen}
    {#each children as child}
      <IndustryGroup
        industryGroup={child}
        {searchString}
        {values}
        on:select={handleSelect}
      />
    {/each}
  {/if}
{/if}

<style lang="postcss">
  .sector-name {
    padding: 0 0.9rem;
    color: #5d6b98;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .sector {
    padding: 0.8rem 0;
    border-bottom: 1px solid #f2f4f7;
    display: flex;
    justify-content: space-between;

    &:hover,
    &:focus {
      background-color: #f2f4f7;

      & .openable {
        display: block;
      }
    }
  }

  .no-bottom-border {
    border-bottom: none;
  }

  .arrow {
    width: 1rem;
    height: 1rem;
    margin-right: 0.75rem;
    display: none;

    & :global(svg) {
      width: 0.75rem;
      height: 0.75rem;

      & :global(path) {
        stroke: #98a2b3;
      }
    }
  }

  .arrow-open {
    display: block;

    & :global(svg) {
      transform: rotate(180deg);
    }
  }
</style>
