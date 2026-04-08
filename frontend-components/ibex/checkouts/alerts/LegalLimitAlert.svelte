<script lang="ts">
  import {legalLimitApplied} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entityDisplayName} from 'Store/ibex/checkouts/profileStore';
  import AlertContainer from 'Components/Common/AlertContainer/AlertContainer.svelte';

  $: message = `The investment amount has been adjusted to be within the legal limit for ${$entityDisplayName}`;
</script>

{#if $legalLimitApplied}
  <div data-testid="legal-limit-alert-container">
    <AlertContainer>
      <div class="legal-limit-message" slot="message">
        {message}
      </div>
    </AlertContainer>
  </div>
{/if}
