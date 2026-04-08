<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  export let isOpen: boolean = false;
  export let results: Array<string> = [];
  export let toggleMemberModal: Function = () => {};
  export let toggleConfirmationModal: Function;
  let modalEl: SvelteComponentTyped;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
    toggleConfirmationModal(false);
    toggleMemberModal(false);
  };
</script>

<Modal
  centered
  large
  {isOpen}
  close={() => toggleModal(false)}
  id="newDocModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4 class="modal-title font-weight-bold" id="modalTitle">
      <span>Import Results</span>
    </h4>
  </div>
  <div slot="content" data-testid="confirmation-modal-content">
    <div class="content-box">
      <ul class="list-group list-group-flush">
        {#each results as result}
          <li class="list-group-item">{result}</li>
        {/each}
      </ul>
    </div>
  </div>
  <div slot="footer">
    <button
      type="button"
      class="btn btn-link"
      on:click={() => toggleModal(false)}>Close</button
    >
  </div>
</Modal>

<style>
  .content-box {
    display: flex;
    align-items: flex-start;
  }
</style>
