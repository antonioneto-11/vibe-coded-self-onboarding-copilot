<script lang="ts">
  import {onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {enforcementsStore} from 'Store/deals/investors/BackgroundChecksStore';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import Enforcement from 'Components/deals/investors/BackgroundChecks/Enforcements/Enforcement.svelte';

  export let isOpen: boolean;
  export let close: Function;

  let isLoading: boolean = false;

  onMount(async () => {
    isLoading = true;
    await enforcementsStore.loadEnforcements();
    isLoading = false;
  });
</script>

<div class="container" data-testid="enforcements-modal">
  <Modal centered {isOpen} {close} newLayout largeContent scrollable>
    <div slot="title" class="bold">Enforcements</div>
    <div slot="content">
      {#if isLoading}
        <LoadingSpinner />
      {:else}
        <did class="list-container">
          {#each $enforcementsStore as enforcement, index}
            <Enforcement {index} {enforcement} />
          {/each}
        </did>
      {/if}
    </div>

    <div slot="footer" class="m-0 p-0">
      <button class="btn btn-primary btn-sm px-3" on:click={() => close()}>
        Ok
      </button>
    </div>
  </Modal>
</div>

<style lang="postcss">
  .container {
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
  }

  .bold {
    color: #101828;
    font-weight: 500;
  }

  .list-container {
    display: flex;
    flex-direction: column;
    border: 1px solid #eaecf0;
    border-radius: 0.5rem;
    margin: 0.3rem 0;
    min-height: 2rem;
    overflow: hidden;
  }
</style>
