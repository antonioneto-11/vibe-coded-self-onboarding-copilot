<script lang="ts">
  import {
    EscrowOnboardingStage,
    escrowOnboardingStages,
  } from 'Store/payments/onboarding/escrowApplicationStore';
  import {onboardingStage} from 'Store/servePaymentsStore';

  import {backToEscrowAccountApplication} from 'Utility/payments/onboarding/escrowApplicationReview';

  import Button from 'Components/Common/Form/Button.svelte';
  import StageProgressList from 'Components/Common/StageProgressList.svelte';

  const stages = escrowOnboardingStages;
  const currentStage = EscrowOnboardingStage.ApplicationReview;

  const handleBack = async (): Promise<void> => {
    const escrowApplicationStage = await backToEscrowAccountApplication();
    onboardingStage.set(escrowApplicationStage);
  };
</script>

<div class="escrow-application-review" data-testid="escrow-application-review">
  <StageProgressList {stages} {currentStage} />
  <div class="escrow-notify-container" data-testid="escrow-notify-container">
    <i class="far fa-clock clock-icon" />
    <span class="escrow-notify-text">
      Escrow application review and account setup can take up to 5-10 business
      days. We will notify you once the setup is complete.
    </span>
  </div>

  <div class="button-container" data-testid="back-button-container">
    <Button
      class="back-button"
      label="Back to escrow account application"
      id="back-to-escrow-account"
      on:click={handleBack}
    />
  </div>
</div>

<style>
  :root {
    --primary-color: #2e9990;
    --primary-text: #257a73;
    --primary-border: #abd6d3;
    --primary-background: #fafcfc;
  }

  .escrow-application-review {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    width: 62.5rem;
    padding: 1.5rem;
    gap: 1.5rem;
    border-radius: 0.1875rem;
    background: #fff;
    box-shadow: 0px 1px 5px 0px rgba(0, 0, 0, 0.25);
  }

  .clock-icon {
    color: var(--primary-color);
    margin-right: 0.62rem;
    margin-bottom: -0.18rem;
    font-size: 1.22rem;
  }

  .escrow-notify-container {
    width: 100%;
    padding: 1rem;
    gap: 0.75rem;
    border-radius: 0.25rem;
    border: 1px solid var(--primary-border);
    background: var(--primary-background);
  }

  .escrow-notify-text {
    color: var(--primary-text);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .button-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.625rem;
    align-self: stretch;

    & :global(.back-button) {
      color: white;
      font-size: 0.9rem;
      padding: 0.625rem 1rem;
      background-color: var(--primary-color);
      border-color: var(--primary-color);
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    }
  }
</style>
