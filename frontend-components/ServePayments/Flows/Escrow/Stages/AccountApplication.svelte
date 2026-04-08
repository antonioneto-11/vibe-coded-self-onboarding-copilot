<script lang="ts">
  import {onMount} from 'svelte';

  import {
    uploadedFileList,
    escrowOnboardingStages,
    EscrowOnboardingStage,
  } from 'Store/payments/onboarding/escrowApplicationStore';
  import {onboardingStage} from 'Store/servePaymentsStore';

  import {
    loadDocuments,
    submitEscrowAccountApplication,
  } from 'Utility/payments/onboarding/escrowApplication';

  import ToggleOnboardingLink from 'Components/ServePayments/ToggleOnboardingLink.svelte';
  import StageProgressList from 'Components/Common/StageProgressList.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import StaticDownloadSection from 'Components/Common/StaticDownloadSection.svelte';
  import NumberedIconsList from 'Components/Common/NumberedIconsList.svelte';
  import UploadFileSection from 'Components/ServePayments/Flows/Escrow/Stages/ApplicationReview/UploadFileSection.svelte';
  import {navLinksStore} from 'Store/navLinksStore';

  export let escrowPossible = false;
  export let isLoading: boolean = false;

  const stages = escrowOnboardingStages;
  const currentStage = EscrowOnboardingStage.EscrowAccountApplication;

  const items: string[] = [
    'Business Information Package',
    'Entity docs',
    'EIN Letter (letter from IRS)',
    'Copy of ID (any beneficial owners with 25% or more)',
    'Bad Actor Checks',
  ];
  const downloadLink: string = '/files/Business_Information_Packet_8.2.22.pdf';
  const fileName = 'Business Information Package.pdf';

  const handleSubmit = async (): Promise<void> => {
    const newOnboardingStage = await submitEscrowAccountApplication();

    onboardingStage.set(newOnboardingStage);
    await navLinksStore.fetchNavLinks();
  };

  onMount(async () => {
    isLoading = true;
    await loadDocuments();
    isLoading = false;
  });
</script>

<div
  data-testid="escrow-account-application"
  class="escrow-account-application"
>
  <div data-testid="escrow-account-application-container" class="container">
    <StageProgressList {stages} {currentStage} />
    <div data-testid="escrow-account-application-notice" class="notice">
      Please fill out the form below, and upload it along with any of the
      following supporting documents:
    </div>
    <NumberedIconsList {items} />
    <StaticDownloadSection {downloadLink} {fileName} />
    <UploadFileSection bind:isLoading />
    <div class="button-container">
      <Button
        class="submit-application-button"
        disabled={isLoading || $uploadedFileList.length === 0}
        label="Submit Application"
        id="escrow-account-submit-application"
        on:click={handleSubmit}
      />
    </div>
  </div>
  {#if escrowPossible}
    <ToggleOnboardingLink>
      <i class="fal fa-chevron-left fa-xs mr-2" /> Regular payment setup
    </ToggleOnboardingLink>
  {/if}
</div>

<style>
  :root {
    --primary-color: #2e9990;
    --secondary-color: #98a2b3;
  }

  .escrow-account-application {
    display: flex;
    width: 62.5rem;
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }

  .container {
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

  .button-container {
    display: flex;
    align-items: center;
    flex-direction: column;
    width: 100%;

    & :global(.submit-application-button:first-child) {
      background-color: var(--primary-color);
      border-color: var(--primary-color);
      color: white;

      &:disabled,
      &.disabled {
        background-color: var(--secondary-color);
        border-color: var(--secondary-color);
      }
    }
  }

  .notice {
    gap: 0.5rem;
    align-self: stretch;
  }
</style>
