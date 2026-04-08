<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {ConfirmationModal} from '.';

  export const meta = {
    title: 'Organisms/ConfirmationModal',
    component: ConfirmationModal,
  };
</script>

<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';

  let open = false;

  const openModal = () => {
    open = true;
  };

  const handleConfirm = () => {
    console.log('Confirmed!');
    open = false;
  };

  const handleClose = () => {
    console.log('Cancelled!');
    open = false;
  };
</script>

<Template>
  <div class="flex flex-col space-y-4 w-[200px]">
    <Button label="Open Confirmation Modal" on:click={openModal} />
  </div>

  <ConfirmationModal
    bind:open
    title="Confirm Action"
    message="Are you sure you want to proceed?"
    textBody="This action cannot be undone. Please confirm to continue."
    confirmButtonLabel="Confirm"
    cancelButtonLabel="Cancel"
    onConfirm={handleConfirm}
    onClose={handleClose}
  />
</Template>

<Story name="Overview" />
