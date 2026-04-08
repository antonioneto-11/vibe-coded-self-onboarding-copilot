<script lang="ts">
  import {onboardingStage, OnboardingStage} from 'Store/servePaymentsStore';

  import AccountApplication from 'Components/ServePayments/Flows/Escrow/Stages/AccountApplication.svelte';
  import ApplicationReview from 'Components/ServePayments/Flows/Escrow/Stages/ApplicationReview.svelte';

  export let escrowPossible = false;
</script>

<div data-testid="escrow-flow">
  {#if $onboardingStage === OnboardingStage.EscrowAccountApplication}
    <AccountApplication {escrowPossible} />
  {:else if $onboardingStage === OnboardingStage.EscrowApplicationReview}
    <ApplicationReview />
  {/if}
</div>
