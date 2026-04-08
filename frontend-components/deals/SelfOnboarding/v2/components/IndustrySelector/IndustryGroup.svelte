<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {
    getIndustriesAndSubIndustries,
    matchesSearch,
  } from 'Utility/deals/SelfOnboarding/v2/industrySelectorUtility';
  import type {Item} from 'Utility/deals/SelfOnboarding/v2/industrySelectorUtility';
  import GICS from 'gics';

  export let industryGroup: Item;
  export let searchString: string;
  export let values: Array<string> = [];

  const dispatchEvent = createEventDispatcher();
  const children: Item[] = getIndustriesAndSubIndustries(industryGroup);

  const selectIndustry = (industry: Item): void => {
    if (values.find(value => value === industry.code)) return;

    dispatchEvent('select', {code: industry.code});
  };

  $: showAllChildren = searchString
    ? matchesSearch(industryGroup, searchString) ||
      matchesSearch(new GICS(industryGroup.code).sector, searchString)
    : true;

  $: showGroup = searchString
    ? showAllChildren ||
      children.some(child => matchesSearch(child, searchString))
    : true;
</script>

{#if showGroup}
  <div class="container" data-testid="industry-group">
    <span class="industry-group">{industryGroup.name}</span>
    <ul class="p-0">
      {#each children as child, index}
        {#if showAllChildren || matchesSearch(child, searchString)}
          <li
            class="industry"
            data-testid={`industry-${index}`}
            class:no-bottom-border={index === children.length}
            class:disabled={values.find(value => value === child.code)}
            on:click={() => selectIndustry(child)}
          >
            {child.name}
          </li>
        {/if}
      {/each}
    </ul>
  </div>
{/if}

<style lang="postcss">
  .container {
    background-color: white;
    border-bottom: 1px solid #f2f4f7;
    padding: 0.5rem 0 0 0;
  }

  .industry-group {
    color: #7d89b0;
    font-size: 0.75rem;
    padding: 1rem 0.9rem 0.25rem 0.9rem;
    font-weight: 600;
  }

  .industry {
    font-size: 1rem;
    line-height: 1rem;
    list-style-type: none;
    padding: 0.8rem 0.9rem;

    &:hover,
    &:focus {
      background-color: #fcfcfd;
    }

    &.disabled {
      color: gray;

      &:hover,
      &:focus {
        background-color: inherit;
      }
    }
  }

  .no-bottom-border {
    border-bottom: none;
  }
</style>
