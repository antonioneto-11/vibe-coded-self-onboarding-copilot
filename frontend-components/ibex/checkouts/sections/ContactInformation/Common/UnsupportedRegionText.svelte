<script lang="ts">
  import {isCountryBlocked} from 'Utility/checkoutFlow/contactInformation/regionBlocks';

  export let countryCode: string;

  $: ({blocked, reason} = isCountryBlocked(countryCode));
</script>

<div class="error-text">
  {#if blocked}
    <div data-testid="region-blocked-message">
      {reason.userMessage}
    </div>
  {/if}
</div>

<style lang="postcss">
  .error-text {
    color: #b54708;
    font-size: 0.75rem;
    font-weight: 500;
    margin: 0.5rem 0;
  }
</style>
