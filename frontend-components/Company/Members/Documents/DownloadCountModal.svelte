<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import {documentsStore} from 'Store/engage/issuer/CompanyDocumentsStore';

  export let title: string = '';
  export let id: number = null;

  let results: Array<string> = [];
  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;

  const timeFormatter = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const toggleModal = async (state: boolean): Promise<void> => {
    isOpen = state;
    modalEl.toggleNoScroll();
    if (isOpen) {
      results = await documentsStore.getDownloadCountData(id);
    }
  };
</script>

<button
  type="button"
  class={`btn ${$$props.class}`}
  on:click={() => toggleModal(true)}
  data-testid="entity-button"
>
  {title}
</button>

<Modal
  centered
  {isOpen}
  close={() => toggleModal(false)}
  id="newDocModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4 class="modal-title font-weight-bold" id="modalTitle">
      <span>Downloads</span>
    </h4>
  </div>
  <div slot="content">
    <div class="content-box">
      <table class="table table-striped">
        <tbody>
          {#each results as result, index (index)}
            <tr>
              <td>
                <i class="fal fa-user-alt text-muted" />
              </td>
              <td> Download </td>
              <td>
                {timeFormatter(result)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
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
