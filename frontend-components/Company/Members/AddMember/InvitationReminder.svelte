<script lang="ts">
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';
  import {showInvitationReminderModal} from 'Utility/companies/engage/ActionButtonUtilities';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import InvitationEmail from 'Components/Company/Members/AddMember/InvitationEmail.svelte';
  import PreviewInvitationEmail from 'Components/Company/Members/AddMember/PreviewInvitationEmail.svelte';
  import Envelope from 'Components/Common/icons/footer/envelope.svelte';
  import {alerts} from 'Store/globalStore';
  import {currentCompany} from 'Store/companiesStore';
  import {sendInvitationReminder} from 'Utility/companies/shareholders/ShareholdersUtility';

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
        alerts.add('success', 'Invitation reminder sent successfully');
      } else {
        throw new Error('Failed to send invitation reminder');
      }
    } catch (error) {
      alerts.add('danger', error?.message);
    } finally {
      handleClose();
    }
  };
</script>

<Modal
  largeContent
  large
  centered
  bind:isOpen={$showInvitationReminderModal}
  close={handleClose}
  newLayout
  scrollable
>
  <div slot="title" data-testid="old-invitation-reminder-email-title">
    <div class="modal__title">Reminder Email</div>
    <span class="modal__text">
      This reminder email will be sent to {membersCount} contacts who haven't created
      their account yet.
    </span>
  </div>

  <div slot="content">
    {#if openPreview}
      <PreviewInvitationEmail {openPreview} showReturnButton={false} />
    {:else}
      <InvitationEmail editorOnly openCustomEmailEditor compact />
    {/if}
  </div>

  <div slot="footer">
    {#if openPreview}
      <button
        type="submit"
        class="btn btn-primary"
        data-testid="preview-close-button"
        on:click={() => (openPreview = false)}
      >
        Close Preview
      </button>
    {:else}
      <button
        type="button"
        class="btn btn-link btn-outline-primary"
        data-testid="cancel-button"
        on:click={handleClose}>Cancel</button
      >
      <button
        type="button"
        class="btn btn-link btn-outline-primary mx-2"
        data-testid="preview-button"
        on:click={() => (openPreview = true)}>Preview</button
      >
      <button
        type="submit"
        class="btn btn-primary"
        data-testid="send-email-button"
        on:click={handleSendEmail}
      >
        <Envelope />
        Send Email
      </button>
    {/if}
  </div>
</Modal>

<style lang="postcss">
  .modal__title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    color: #101828;
  }

  .modal__text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    padding-right: 1.25rem;
    margin-bottom: 1rem;
  }
</style>
