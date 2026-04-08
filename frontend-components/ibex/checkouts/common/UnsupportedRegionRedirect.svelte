<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import NextArrow from 'Components/Common/icons/NextArrow.svelte';
  import redirectToLegacy from 'Utility/checkoutFlow/contactInformation/legacyRedirection';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';

  const redirection = redirectToLegacy(entity);

  $: url = !$embeddedWebComponent ? $redirection.url : null;
</script>

<div>
  {#if $redirection.redirect}
    <a
      class="btn btn-primary btn-lg btn-block my-1 submit-button"
      href={url}
      data-testid="redirection-button"
    >
      Continue <NextArrow />
    </a>
  {:else}
    <slot name="submit-button"><div data-testid="slot-button" /></slot>
  {/if}
</div>
