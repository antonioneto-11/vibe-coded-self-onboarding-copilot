<script lang="ts">
  import FloatingContainer from 'Components/Common/FloatingContainer/FloatingContainer.svelte';
  import LaunchDealModal from './Modal.svelte';
  import RocketIcon from '../launchChecklist/localComponents/RocketIcon.svelte';
  import {
    isDealReadyForLaunchStore,
    isLaunchDealModalOpen,
  } from './launchDealStore';
  import {launchChecklistStore} from '../launchChecklist/launchChecklistStore';

  export let dealId: number;

  launchChecklistStore.subscribe(current_value => {
    if (!current_value.length) return;

    $isDealReadyForLaunchStore = current_value.every(section => {
      return section.progress.every(step => step.isComplete);
    });
  });

  const openLaunchDealModal = () => {
    isLaunchDealModalOpen.set(true);
  };
</script>

{#if $isDealReadyForLaunchStore}
  <FloatingContainer>
    <div class="button-container">
      <button
        class="btn btn-primary save-button"
        on:click={openLaunchDealModal}
      >
        <RocketIcon />
        Launch Deal
      </button>
    </div>
  </FloatingContainer>
{/if}

{#if $isLaunchDealModalOpen}
  <LaunchDealModal bind:isModalOpen={$isLaunchDealModalOpen} {dealId} />
{/if}

<style lang="scss">
  .button-container {
    display: flex;
    justify-content: center;
    align-items: center;
    bottom: 1rem;
    width: 10rem;
    gap: 1rem;
    padding: 0.5rem;
    border-radius: 3rem;
    background: #fcfcfd;
    box-shadow:
      0px 2px 4px -2px rgba(16, 24, 40, 0.06),
      0px 4px 8px -2px rgba(16, 24, 40, 0.1);

    .save-button {
      padding: 0.5rem 0.875rem;
      gap: 0.5rem;
      flex: 1 0 0;
      border-radius: 1.75rem;
      border: 1px solid #2e9990;
      background: #2e9990;
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.25rem;
    }
  }
</style>
