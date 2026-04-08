<script lang="ts">
  import ActionButton from './CompanyQuestions/ActionButton.svelte';
  import Modal from 'Components/Modal/Modal.svelte';
  import {modal} from 'Store/ModalStore';
</script>

<Modal show={$modal}>
  <ActionButton />
</Modal>
