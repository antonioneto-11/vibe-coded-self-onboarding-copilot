<script lang="ts">
  import {LinkPosition} from 'Components/AgreementTab/OfferingOverview/types';

  import Link from 'Components/AgreementTab/OfferingOverview/locals/Link.svelte';

  export let text = '';
  export let link: {text: string; href: string; position: LinkPosition} = null;
</script>

<div class="description" data-testid="description">
  {#if link && link.position === LinkPosition.START}
    <Link text={link.text} href={link.href} />
  {/if}
  {text}
  {#if link && link.position === LinkPosition.END}
    <Link text={link.text} href={link.href} />
  {/if}
</div>

<style lang="postcss">
  .description {
    color: #667085;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
  }
</style>
