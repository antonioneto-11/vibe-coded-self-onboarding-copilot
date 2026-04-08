<script lang="ts">
  import {launchChecklistStore} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {toggleOnboarding, onboardingStage} from 'Store/servePaymentsStore';

  const toggleBetweenEscrowAndQuestionnaire = async (): Promise<void> => {
    const newOnboardingStage = await toggleOnboarding();

    onboardingStage.set(newOnboardingStage);

    launchChecklistStore.switchPaymentsSection(newOnboardingStage);
  };
</script>

<div class="escrow-screen-link">
  <span
    class="escrow-screen-text"
    data-testid="toggle-onboarding-link"
    on:click={toggleBetweenEscrowAndQuestionnaire}
    on:keydown={toggleBetweenEscrowAndQuestionnaire}
    role="button"
    tabindex="0"
  >
    <slot />
  </span>
</div>

<style>
  .escrow-screen-text {
    color: #2e9990;
    cursor: pointer;
  }
</style>
