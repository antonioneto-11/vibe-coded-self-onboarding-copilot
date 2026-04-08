<script lang="ts">
  import {showInvitationReminderModal} from 'Utility/companies/engage/ActionButtonUtilities';
  import {Modal} from 'Catalyst/components/Modal';
  import NewInvitationEmail from 'Components/Company/Members/AddMember/new/NewInvitationEmail.svelte';
  import {Button} from 'Catalyst/components/Button';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import PreviewInvitationEmail from 'Components/Company/Members/AddMember/PreviewInvitationEmail.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {sendInvitationReminder} from 'Utility/companies/shareholders/ShareholdersUtility';
  import {currentCompany} from 'Store/companiesStore';

  $: membersCount = $membersFilterStore.filter(
    member => member.guest_enabled
  ).length;

  const handleClose = async () => {
    openPreview = false;
    showInvitationReminderModal.set(false);
  };

  let openPreview = false;

  const handleSendEmail = async () => {
    try {
      const response = await sendInvitationReminder(
        $currentCompany.id,
        $membersFilterStore
          .filter(item => item.guest_enabled)
          .map(item => item.id)
      );

      if (response.ok) {
        alertStore.setAlert({
          type: 'success',
          message: 'Invitation reminder sent successfully',
        });
      } else {
        throw new Error('Failed to send invitation reminder');
      }
    } catch (error) {
      alertStore.setAlert({
        type: 'danger',
        message: error?.message,
      });
    } finally {
      handleClose();
    }
  };
</script>

<CatalystApp>
  <Modal
    open={$showInvitationReminderModal}
    title="Reminder Email"
    on:close={handleClose}
  >
    <div
      slot="sub_header"
      data-testid="new-invitation-reminder-email-sub-header"
    >
      This reminder email will be sent to {membersCount} contacts who haven't created
      their account yet.
    </div>
    <div slot="body" class="px-4">
      {#if openPreview}
        <PreviewInvitationEmail {openPreview} showReturnButton={false} />
      {:else}
        <NewInvitationEmail editorOnly openCustomEmailEditor compact />
      {/if}
    </div>
    <div slot="footer" class="px-4 flex justify-end gap-2">
      {#if openPreview}
        <Button label="Close Preview" on:click={() => (openPreview = false)} />
      {:else}
        <Button label="Cancel" style="outlined" on:click={handleClose} />
        <Button
          label="Preview"
          style="outlined"
          on:click={() => (openPreview = true)}
        />
        <Button
          label="Send Email"
          leadingIcon="mail"
          on:click={handleSendEmail}
        />
      {/if}
    </div>
  </Modal>
</CatalystApp>
