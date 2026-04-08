<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';

  let isOpen: boolean = false;
  export let title = 'Company Permissions Modal';
  export let customClass = 'btn modal-btn';

  const toggleModal = (state: boolean): void => {
    isOpen = state;
  };
</script>

<div class="header-actions">
  <button
    class={`permission-modal ${customClass}`}
    on:click={() => toggleModal(true)}
    data-testid="modal-permission-button"
  >
    <i
      class="fas fa-fw fa-sm fa-plus"
      data-testid="modal-permissions-button-icon"
    />
    {title}
  </button>
</div>

<Modal
  centered
  {isOpen}
  close={() => toggleModal(false)}
  class="text-left text-black "
>
  <div slot="title">
    <h5 class="modal-title font-weight-bold" id="modalTitle">{title}</h5>
  </div>
  <div slot="content" class="form-content">
    <p>
      This option is only available to companies with the Engage service active.
      Contact your customer success representative for more information.
    </p>
    <div class="modal-footer-permissions">
      <button on:click={() => toggleModal(false)} class="btn btn-primary">
        Ok
      </button>
    </div>
  </div>
</Modal>

<style lang="postcss">
  .header-actions {
    padding: 0.5rem;
    display: flex;
    justify-content: end;
  }

  .modal-btn {
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 1rem;
    height: 2.5rem;
    background: #2e9990;
    border-radius: 0.25rem;
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #ffffff;
  }

  .modal-footer-permissions {
    display: flex;
    justify-content: end;
    background-color: #fff;
  }
</style>
