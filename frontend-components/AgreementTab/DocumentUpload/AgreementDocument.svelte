<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonVariant} from 'Types/shared/Button';
  import ComponentsModal from './ComponentsModal.svelte';

  let isComponentsModalOpen = false;

  const openComponentsModal = () => {
    isComponentsModalOpen = true;
  };

  const openPreview = () => {
    window
      .open(
        `/deals/${$offeringDetailsStore.id}/agreement/blank_preview`,
        '_blank',
        'noopener,noreferrer'
      )
      .focus();
  };
</script>

<ComponentsModal
  isOpen={isComponentsModalOpen}
  on:close={() => (isComponentsModalOpen = false)}
/>
<div class="outer-container">
  <div class="title">Agreement document (PDF)</div>
  <div class="button-container">
    <Button variant={ButtonVariant.GHOST} on:click={openComponentsModal}>
      Customize components
    </Button>
    <Button on:click={openPreview}>Preview</Button>
  </div>
</div>

<style>
  .outer-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .button-container {
    display: flex;
    gap: 0.5rem;
  }

  .title {
    font-family: 'Avenir Next', sans-serif;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5555555;
  }
</style>
