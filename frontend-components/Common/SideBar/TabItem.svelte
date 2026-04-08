<script lang="ts">
  import type {SideBarItem} from 'Store/organizationDashboardStore';
  import SideBarIcon from '../icons/SideBarIcon.svelte';

  export let activeTabValue: string;
  export let tabItem: SideBarItem;
  export let testId: string;
  export let iconWithFill: boolean = false;
</script>

<div
  class="item"
  class:active={activeTabValue === tabItem.value}
  class:colorFill={iconWithFill}
  data-testid={testId}
>
  {#if tabItem.icon}
    <div class="item-icon" data-testid="item-icon">
      <SideBarIcon icon={tabItem.icon} />
    </div>
  {/if}
  {tabItem.label}
</div>

<style lang="postcss">
  .item {
    display: flex;
    align-items: center;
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
      background-color: #f2f4f7;
      color: #101828;

      & :global(path) {
        stroke: #101828;
      }
    }

    &:hover {
      background-color: #f2f4f7;
    }
  }

  .item-icon {
    margin-right: 0.875rem;
  }

  .colorFill {
    &.active {
      & :global(path) {
        fill: #101828;
        stroke: #101828;
      }
    }
  }
</style>
