<script lang="ts">
  import Content from './Company/PlanPermissionsContent/PlanPermissionContent.svelte';
  import Modal from './Modal/Modal.svelte';
  import {modal} from 'Store/ModalStore';
  export let modalTitle = '';
  export let favicon = '';
  export let btnTitle = '';
  export let btnClasses = 'btn btn-sm btn-primary font-weight-bold';
</script>

<div class="permission-content">
  <Modal show={$modal}>
    <Content {modalTitle} {favicon} {btnTitle} {btnClasses} />
  </Modal>
</div>

<style lang="postcss">
  .permission-content :global(.window) {
    margin-top: unset;
    width: 25rem;
    height: 13.75rem;
    padding: 2rem 2rem 1.5rem 2rem;
    @media screen and (max-width: 767px) {
      max-width: 90%;
      max-height: 75%;
    }
  }
  .permission-content :global(.content) {
    margin-top: unset;
    padding: unset;
  }
</style>
