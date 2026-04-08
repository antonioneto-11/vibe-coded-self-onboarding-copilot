<script lang="ts">
  import type {EntityTab} from 'Store/rerunAlloySearchStore';
  import {needFieldsUpdate} from 'Store/rerunAlloySearchStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let entitiesTabs = [];
  export let activeTabValue: number = null;
  export let activeHolderStore = null;

  const handleClick = (entityTab: EntityTab) => {
    activeTabValue = entityTab.id;
    activeHolderStore = entityTab.profileHolderStore;
  };
</script>

<div class="tab-container" class:full-width={true} data-testid="tab-container">
  <ul>
    {#each entitiesTabs as entityTab}
      <li
        class:active={activeTabValue === entityTab.id}
        data-testid="tab-{entityTab.id}"
      >
        <span
          use:accessibilityClick={() => handleClick(entityTab)}
          data-testid="tab-label-{entityTab.id}"
        >
          {entityTab.label}
          {#if needFieldsUpdate(entityTab.searchEntity)}
            <span class="heading-badge"
              >{entityTab?.searchEntity?.requiredFieldsCount}</span
            >
          {/if}
        </span>
        <div class="under-line" data-testid="under-line" />
      </li>
    {/each}
  </ul>
</div>

<style lang="postcss">
  .heading-badge {
    background-color: rgba(var(--primary-rgb), 0.1);
    border-radius: 0.25rem;
    padding: 0 0.35rem;
    margin-left: 0.5rem;
  }

  .tab-container {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.375rem;
    color: #262626;
    border-top: 1px solid #f0f0f0;
    position: relative;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    padding-left: 0;
    margin-bottom: 0;
    list-style: none;
    border-bottom: 1px solid #dee2e6;
    width: 100%;
  }

  span {
    border: 1px solid transparent;
    display: flex;
    padding: 0.5rem 1rem;
    cursor: pointer;
  }

  span:hover {
    border-color: #e9ecef #e9ecef #dee2e6;
    transition: border-color 0.3s ease-in-out;
  }

  li.active > span {
    font-style: normal;
    font-weight: 600;
    color: var(--primary);
  }

  .under-line {
    width: 0;
    transition: width 0.3s ease;
  }

  li.active > .under-line {
    width: 4.5625rem;
    height: 0.125rem;
    background: var(--primary);
    border-radius: 0.125rem;
    transform: matrix(1, 0, 0, -1, 0, 0);
    margin: auto;
  }

  .full-width {
    background: #fcfcfd;
    border-top: none;

    & span {
      &:hover {
        border-color: transparent;
      }
    }

    & li.active > .under-line {
      width: 100%;
    }
  }
</style>
