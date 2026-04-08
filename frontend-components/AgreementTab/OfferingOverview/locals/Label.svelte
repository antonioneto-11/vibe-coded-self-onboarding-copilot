<script lang="ts">
  import type {LinkPosition} from 'Components/AgreementTab/OfferingOverview/types';

  import Description from './Description.svelte';

  export let text = '';
  export let description = '';
  export let link: {text: string; href: string; position: LinkPosition} = null;
</script>

<div data-testid="label" class="label-container">
  <div class="text font-weight-bold">
    {text}
  </div>
  {#if description}
    <Description text={description} {link} />
  {/if}
</div>

<style lang="postcss">
  .text {
    color: #344054;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */
  }
</style>
