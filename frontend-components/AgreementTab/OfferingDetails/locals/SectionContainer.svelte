<script lang="ts">
  import ChevronUp from 'Components/Common/icons/ChevronUpIcon.svelte';
  import ChevronDown from 'Components/Common/icons/ChevronDownIcon.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  export let title = '';
  export let closable = false;
  let isOpen: boolean = false;
  $: showContent = !closable || isOpen;
  const toggleOpen = () => {
    isOpen = !isOpen;
  };
</script>

<section class="outer-container">
  <div class="header" use:accessibilityClick={toggleOpen} class:closable>
    <h2 class="title">{title}</h2>
    {#if closable}
      {#if isOpen}
        <span><ChevronUp /></span>
      {:else}
        <span><ChevronDown /></span>
      {/if}
    {/if}
  </div>
  {#if showContent}
    <div class="inner-container" data-testid="content-section">
      <slot />
    </div>
  {/if}
</section>

<style>
  .outer-container {
    border: 1px solid #eaecf0;
    border-radius: 4px;
    box-shadow:
      0px 2px 4px -2px rgba(16, 24, 40, 0.06),
      0px 4px 8px -2px rgba(16, 24, 40, 0.1);
    display: flex;
    flex-direction: column;
  }
  .inner-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    width: 100%;
    padding: 0 1.5rem 1.5rem 1.5rem;
  }
  .header {
    display: flex;
    justify-content: space-between;
    padding: 1.5rem;

    &.closable:hover {
      cursor: pointer;
    }
  }
  .title {
    color: #0d0d0c;
    font-size: 1.25rem;
    font-weight: 500;
    line-height: 1.2;
    margin: 0;
  }
</style>
