<script lang="ts">
  import AlertContainer from 'Components/Common/AlertContainer/AlertContainer.svelte';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import redirectToLegacy from 'Utility/checkoutFlow/contactInformation/legacyRedirection';

  const redirection = redirectToLegacy(entity);

  $: clickable = !$embeddedWebComponent;
  $: displayText = clickable
    ? 'Please click here to continue your investment'
    : 'Investors with this type cannot invest in this offering';
</script>

{#if $redirection.redirect}
  <div class="py-2">
    <AlertContainer {clickable} type="warning" link={$redirection.url}>
      <div slot="message">{displayText}</div>
    </AlertContainer>
  </div>
{/if}
