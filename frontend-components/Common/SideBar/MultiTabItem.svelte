<script pt lang="ts">
  import type {SideBarItem} from 'Store/organizationDashboardStore';
  import {slide} from 'svelte/transition';
  import AngleDown from '../icons/AngleDown.svelte';
  import SideBarIcon from '../icons/SideBarIcon.svelte';

  export let tabItem: SideBarItem;
  export let activeTabValue: string;

  let showSubItems: boolean = false;
  let subItemActive: boolean = false;

  $: {
    if (activeTabValue) {
      subItemActive = tabItem.subItems.some(
        subItem => subItem.value === activeTabValue
      );
      if (subItemActive) {
        showSubItems = true;
      }
    }
  }
</script>

<div class="multitab-container">
  <div
    class="multitab"
    class:active={subItemActive}
    aria-expanded={showSubItems || subItemActive}
    on:click={() => (showSubItems = !showSubItems)}
  >
    <div class="text-container">
      {#if tabItem.icon}
        <div class="item-icon" data-testid="multitab-icon">
          <SideBarIcon icon={tabItem.icon} />
        </div>
      {/if}
      {tabItem.label}
    </div>
    <AngleDown />
  </div>
  {#if showSubItems}
    <div transition:slide={{duration: 300}}>
      <slot name="sub-items" />
    </div>
  {/if}
</div>

<style lang="postcss">
  .multitab-container {
    & :global(.item) {
      padding-left: 3.25rem;
    }
  }

  .multitab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 0.375rem;
    padding: 0.5rem 0.75rem;
    color: #344054;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5rem;
    transition: all 0.3s ease;
    cursor: pointer;
    margin-bottom: 0.25rem;

    &.active {
      color: #101828;

      & :global(path) {
        stroke: #101828;
      }
    }

    &:hover {
      background-color: #f2f4f7;
    }

    & :global(.angle-down) {
      transition: transform 0.2s ease-in;
      margin-right: 1rem;
    }

    &[aria-expanded='true'] :global(.angle-down) {
      transform: rotate(0.5turn);
    }
  }

  .text-container {
    display: flex;
  }

  .item-icon {
    margin-right: 0.875rem;
  }
</style>
