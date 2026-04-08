<script lang="ts">
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import {
    currentOnboardingStep,
    progressIndicators,
  } from 'Store/companiesStore';

  let parentCount = {};
  let stepLabels = {};

  $: {
    if ($progressIndicators) {
      parentCount = $progressIndicators.parentCount;
      stepLabels = $progressIndicators.stepLabels;
    }
  }

  let showOnboardingTasks: boolean = true;

  const switchTab = (parent: string) => {
    const currentNextStep = $progressIndicators.pendingSteps.filter(
      step => step.parent === parent
    )[0];
    currentOnboardingStep.set({
      tab: currentNextStep.parent,
      field: currentNextStep.field,
      calledFromWidget: true,
    });
    progressIndicators.scrollToInputTarget($currentOnboardingStep.field);
  };

  const dismissOnboardingWizard = async () => {
    showOnboardingTasks = false;
    await progressIndicators.completeOnboardingWizard();
    await progressIndicators.getProgress();
  };
</script>

{#if showOnboardingTasks}
  <div class="settings-activities">
    <div class="settings-activities-header">
      <div class="activities-text" data-testid="activities-text">
        <p class="activities-title" data-testid="activities-title">
          Engage your investors directly on the world's best capital raising
          platform.
        </p>
        Edit these sections and ditch that email/spreadsheet workaround for your most
        efficient IR experience:
      </div>
      <div
        class="activities-close"
        on:click={dismissOnboardingWizard}
        on:keydown={dismissOnboardingWizard}
        role="button"
        tabindex="0"
      >
        <CloseIcon />
      </div>
    </div>
    <div class="activities">
      {#each Object.entries($progressIndicators.pendingCount) as [key, value], idx}
        {#if value > 0}
          <button class="task" on:click={() => switchTab(key)}>
            {stepLabels[idx] ? stepLabels[idx]['label'] : ''}
            {#if parentCount[key] > 1}
              {`(${parentCount[key] - value}/${parentCount[key]})`}
            {/if}
            <RightArrow />
          </button>
        {/if}
      {/each}
    </div>
  </div>
{/if}

<style lang="postcss">
  .settings-activities {
    display: flex;
    flex-direction: column;
    background-color: #fafcfc;
    border: 1px solid #abd6d3;
    border-radius: 4px;
    padding: 1rem;
    margin: 24px 0 24px;
  }
  .settings-activities-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .activities-text {
    font-size: 14px;
    line-height: 20px;
    color: #2e9990;

    & .activities-title {
      color: #257a73;
      font-weight: 600;
      margin-bottom: 4px;
    }
  }

  .activities-close {
    cursor: pointer;
  }

  .activities {
    margin-top: 12px;

    & .task {
      color: #257a73;
      display: flex;
      align-items: center;
      font-weight: 500;
      font-size: 14px;
      line-height: 20px;
      width: fit-content;
      margin-bottom: 0.25rem;
      background: transparent;
      border: none;
      transition: all 0.3s ease;

      &:hover {
        color: #267e76;
      }

      &:focus {
        outline: none;
      }

      & :global(svg) {
        margin-left: 12.17px;
      }
    }
  }
</style>
