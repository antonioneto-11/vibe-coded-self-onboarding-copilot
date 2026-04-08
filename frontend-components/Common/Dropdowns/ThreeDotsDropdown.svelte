<script lang="ts">
  import {onMount} from 'svelte';
  import EllipsisMenu from 'Components/Common/icons/EllipsisMenu.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let isOpen: boolean = false;

  let dropdownButton: HTMLElement;
  let dropdownBox: HTMLElement;

  const handleClickOutside = (event: Event) => {
    // We have to do it this way because, otherwise, it doesn't work in web components (e.g., in dm-checkout, etc.).
    const composedPath = event.composedPath();

    if (
      !composedPath.includes(dropdownBox) &&
      !composedPath.includes(dropdownButton)
    ) {
      isOpen = false;
    }
  };

  const toggle = () => (isOpen = !isOpen);

  onMount(() => {
    window.addEventListener('click', evt => handleClickOutside(evt));
  });
</script>

<div
  class="menu-nav"
  data-testid="menu-nav"
  style={$newStyleStore ? 'margin-left: 1rem' : ''}
>
  <div
    class:dropdown-container={$newStyleStore}
    tabindex="-1"
    data-testid="dropdown-container"
  >
    {#if $newStyleStore}
      <button
        bind:this={dropdownButton}
        on:click={toggle}
        aria-expanded={isOpen}
        class="ellipsis-menu"
        data-testid="three-dots"
      >
        <div
          class:ellipsis-container={$newStyleStore}
          class:open={$newStyleStore && isOpen}
        >
          <EllipsisMenu />
        </div>
      </button>
    {:else}
      <button
        bind:this={dropdownButton}
        on:click={toggle}
        aria-expanded={isOpen}
        class="three-dots"
        data-testid="three-dots"
      />
    {/if}
    {#if isOpen}
      <div
        bind:this={dropdownBox}
        class={$newStyleStore ? 'new-dropdown' : 'dropdown'}
        data-testid="dropdown"
        use:accessibilityClick={toggle}
      >
        <div class="items">
          <slot name="buttons-list">No Items</slot>
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .dropdown-container {
    position: relative;
  }

  .ellipsis-menu {
    background-color: transparent;
    border: none;

    &:focus {
      outline: none;
    }
  }

  .menu-nav {
    position: relative;
    display: flex;
    justify-content: space-between;
  }

  .three-dots {
    background-color: transparent;
    border: none;

    &:focus {
      outline: none;
    }
  }

  .three-dots:after {
    cursor: pointer;
    color: #444;
    content: '\22EE';
    font-size: 20px;
    padding: 0 5px;
  }

  .dropdown {
    display: flex;
    flex-wrap: wrap;
    position: absolute;
    background-color: #fff;
    opacity: 1;
    z-index: 100;
    max-height: 100vh;
    transition:
      opacity 0.2s,
      z-index 0.2s;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 15%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 10%);
    border-radius: 0.185rem;
    right: 0;

    & .items {
      display: flex;
      flex-direction: column;
    }
  }

  .new-dropdown {
    border-radius: 0.75rem;
    border: 1px solid var(--Gray-200, #eaecf0);
    background: var(--white, #fff);
    box-shadow:
      0px 4px 6px -1px rgba(0, 0, 0, 0.1),
      0px 2px 4px -2px rgba(0, 0, 0, 0.1);
    position: absolute;
    z-index: 100;
    right: 0;
  }

  .ellipsis-container {
    display: flex;
    padding: var(--1, 0.25rem);
    align-items: center;
    gap: 0.5rem;
    border-radius: 9999px;
  }

  .open {
    background: rgba(76, 76, 76, 0.12);
  }
</style>
