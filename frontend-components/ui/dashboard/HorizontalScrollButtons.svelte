<script lang="ts">
  import {sineInOut} from 'svelte/easing';
  import {scale} from 'svelte/transition';
  import {createEventDispatcher} from 'svelte';

  export let showLeft: boolean = false;
  export let showRight: boolean = false;

  // left: true if left button was clicked, false otherwise
  const dispatch = createEventDispatcher<{scrollClicked: {left: boolean}}>();

  const handleClick = (left: boolean = false) => {
    dispatch('scrollClicked', {left});
  };

  const btnClasses = 'btn btn-primary scroll-btn scroll-btn-';
  const iconClasses = 'fa fa-xs fa-chevron-';
</script>

<template>
  {#if showLeft}
    <button
      data-testid="horizontal-scroll-button-left"
      transition:scale={{duration: 500, easing: sineInOut}}
      class={`${btnClasses}left`}
      on:click={() => handleClick(true)}
    >
      <i class={`${iconClasses}left`} />
    </button>
  {/if}
  {#if showRight}
    <button
      data-testid="horizontal-scroll-button-right"
      transition:scale={{duration: 500, easing: sineInOut}}
      class={`${btnClasses}right`}
      on:click={() => handleClick(false)}
    >
      <i class={`${iconClasses}right`} />
    </button>
  {/if}
</template>

<style lang="postcss">
  .scroll-btn {
    --scroll-btn-horizontal-offset: 0.25rem;

    border-radius: 50%;
    position: absolute;
    padding: 0;
    width: 1.5rem;
    height: 1.5rem;
    top: calc(50% - 0.75rem);
    display: flex;
    justify-content: center;
    align-items: center;

    box-shadow: 0px 1px 5px rgba(46, 153, 145, 0.5);

    &.scroll-btn-left {
      left: var(--scroll-btn-horizontal-offset);
    }

    &.scroll-btn-right {
      right: var(--scroll-btn-horizontal-offset);
    }
  }
</style>
