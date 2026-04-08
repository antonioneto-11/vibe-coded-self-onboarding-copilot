<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let additionalText: string = '';
  export let title: string;
  export let id: string;
  export let isSectionOpen: boolean = false;

  export const onClosed = () => {
    isSectionOpen = false;
  };

  const onOpened = () => {
    dispatch('activated');
    isSectionOpen = true;
  };
</script>

<div
  class="payment-method"
  data-testid={`${id}-payment-method`}
  on:click={onOpened}
  on:keydown={onOpened}
  role="button"
  tabindex="0"
>
  <div>
    <input type="radio" name="selected-method" {id} checked={isSectionOpen} />
    <span class="title">{title}</span>
    {#if additionalText}
      <span class="estimated-arrival">{additionalText}</span>
    {/if}
  </div>
  <slot name="icons" />
</div>

<style lang="postcss">
  .payment-method {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0.85rem;
    border-bottom: solid 0.1rem
      var(--dm-input-border-color, var(--palettes-neutral-75, #eaecf0));
  }

  .title {
    font-weight: 500;
    margin: 0 0.25rem;
  }

  .estimated-arrival {
    font-weight: 400;
    color: var(--palettes-neutral-575, #667085);
  }
</style>
