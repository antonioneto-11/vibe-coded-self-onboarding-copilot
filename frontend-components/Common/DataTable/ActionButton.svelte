<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import AngleDown from 'Components/Common/icons/AngleDown.svelte';
  import type {Portal} from 'Store/companiesStore';

  export let id: string = '';
  export let name: string = '';
  export let disabled: boolean = false;
  export let subItems: Portal[] = [];
  export let reduceMargin: boolean = false;

  const dispatch = createEventDispatcher();

  const onClick = (props?: Portal): void => {
    dispatch('click', props);
  };
</script>

{#if id === 'add-to-offering'}
  <li class:dropdown-submenu={!disabled}>
    <button
      class="dropdown-item btn-sm"
      data-toggle="dropdown"
      data-testid={id}
      {disabled}
    >
      <div class="submenu">
        {name}
        <AngleDown />
      </div>
    </button>
    <ul class="dropdown-menu" class:reduce-margin={reduceMargin}>
      {#if subItems.length === 0}
        <button class="dropdown-item" disabled> Offering not found </button>
      {:else}
        {#each subItems as subItem}
          <button
            class="dropdown-item"
            data-testid={`subitem-${subItem.id}`}
            on:click={() => onClick(subItem)}
          >
            {subItem.title}
          </button>
        {/each}
      {/if}
    </ul>
  </li>
{:else}
  <button
    type="button"
    class="dropdown-item"
    class:remove-button={id === 'remove-button'}
    data-testid={id}
    {disabled}
    on:click={() => onClick()}
  >
    {name}
  </button>
{/if}

<style lang="scss">
  .dropdown-item {
    border: 0 !important;
    padding-top: 0.565rem !important;
    padding-bottom: 0.565rem !important;
    padding-left: 0.75rem !important;
    border-bottom: 0.065rem solid #d0d5dd !important;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.375rem;
    padding-right: 1.5rem;
    margin-right: 0.5rem;

    &:active {
      background: none;
    }

    &:hover {
      background: none;
    }

    &:focus {
      color: initial;
      outline: none;
    }

    &:last-child {
      border-bottom: none !important;
    }

    &:disabled {
      color: #999999;
    }
  }

  .remove-button {
    color: #b42318;

    &:focus {
      color: #b42318;
    }

    &:disabled {
      color: #be736d;
    }
  }

  .dropdown-submenu {
    position: relative;
  }

  .dropdown-submenu:hover .dropdown-menu,
  .dropdown-submenu:focus .dropdown-menu {
    display: flex;
    flex-direction: column;
    position: absolute !important;
    margin-top: -2.61rem;
    margin-left: 15rem;
    overflow-y: auto;
    overflow-x: hidden;
    max-height: 27rem;
  }

  .reduce-margin {
    margin-left: 10rem !important;
  }

  .submenu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-right: 0.3rem;

    & :global(svg) {
      transform: rotate(270deg);
    }
  }
</style>
