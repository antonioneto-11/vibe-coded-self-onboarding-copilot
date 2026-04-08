<script lang="ts">
  import {progressIndicators, ROOT_TABS} from 'Store/companiesStore';
  import ProgressBar from 'Components/Common/ProgressBar/ProgressBar.svelte';

  export let progress: number = 0;
  export let headerTitle: string = '';
  export let headerSubTitle: string = '';
  const maxValue: number = 100;

  const onHandleNextStep = async () => {
    const nextTab = $progressIndicators.pendingSteps[0].parent;
    const nextField = $progressIndicators.pendingSteps[0].field;
    const isTaskFromRootTab = ROOT_TABS.includes(
      $progressIndicators.pendingSteps[0].parent
    );
    if (!isTaskFromRootTab) {
      await progressIndicators.setNextOnboardingStep('settings', '');
    }
    await progressIndicators.setNextOnboardingStep(nextTab, nextField);
    progressIndicators.scrollToInputTarget(nextField);
  };
</script>

<div class="progress-container" data-testid="progress-test-container">
  <div class="progress-header">
    <span class="progress-header-title">{headerTitle}</span>
    <span>{headerSubTitle}</span>
  </div>

  <ProgressBar {progress} {maxValue} />
  <button
    class="progress-button"
    on:click={onHandleNextStep}
    data-testid="letsgo-button">Let's go!</button
  >
</div>

<style lang="postcss">
  .progress-container {
    background-color: #eaf5f4;
    padding: 1.25rem 1rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #101828;
    margin-bottom: 1.25rem;
  }

  .progress-header {
    font-style: normal;
    font-weight: 400;
  }

  .progress-header-title {
    font-style: normal;
    font-weight: 600;
  }

  .progress-button {
    color: #2e9990;
    border: none;
    background: transparent;
    transition: all 0.3s ease;

    &:hover {
      color: #267e76;
    }

    &:focus {
      outline: none;
    }
  }
</style>
