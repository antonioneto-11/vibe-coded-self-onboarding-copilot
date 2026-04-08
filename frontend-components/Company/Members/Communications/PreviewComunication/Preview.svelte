<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';

  let modalEl: SvelteComponentTyped;
  let isOpen: boolean = false;
  export let title: string = 'News';
  export let htmlContent: string = '';

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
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
  large
  {isOpen}
  close={() => toggleModal(false)}
  id="newPreviewModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4
      class="modal-title font-weight-bold"
      id="modalTitle"
      data-testid="title-modal"
    >
      {title}
    </h4>
  </div>
  <div slot="content" class="ql-editor">
    {@html htmlContent}
  </div>
</Modal>
<svelte:head>
  <style>
    @import '../../../../Common/TextEditor/css/quill.snow.css';
  </style>
</svelte:head>
