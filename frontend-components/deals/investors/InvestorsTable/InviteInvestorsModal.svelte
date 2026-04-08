<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import InviteByEmailForm from './InviteByEmailForm.svelte';
  import {getTableContext} from 'Catalyst/components/Table/ContextComponents/utils/tableContext';

  export let dealId: number;
  export let open: boolean = false;
  export let onClose: (() => void) | undefined = undefined;
  export let onInvited: (() => void) | undefined = undefined;

  const {refreshServerSide} = getTableContext();

  const handleClose = () => {
    open = false;
  };

  const handleInvited = () => {
    // Refresh the table to show the newly invited investor
    refreshServerSide(undefined, true);
    handleClose();
    onInvited?.();
  };
</script>

<Modal
  bind:open
  size="sm"
  title="Invite investors"
  on:close={handleClose}
  data-testid="invite-investors-modal"
>
  <svelte:fragment slot="body">
    <InviteByEmailForm {dealId} onSuccess={handleInvited} />
  </svelte:fragment>
</Modal>
