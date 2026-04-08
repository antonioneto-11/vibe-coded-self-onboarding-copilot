<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {Shareholder} from 'Store/engage/issuer/ShareholdersStore';
  import {currentShareholderStore} from 'Store/engage/issuer/ShareholdersStore';
  import InvitationEmail from 'Components/Company/Members/AddMember/InvitationEmail.svelte';
  import {onMount} from 'svelte';
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import PreviewInvitationEmail from './PreviewInvitationEmail.svelte';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';

  export let shareholder: Shareholder;
  export let companyId: number;

  let isOpen = false;
  let openPreview: boolean = false;

  const toggleModal = () => (isOpen = !isOpen);
  const togglePreview = () => (openPreview = !openPreview);

  onMount(() => {
    currentShareholderStore.set(shareholder);
    invitationEmailStore.getTemplateEmail(companyId);
  });

  const handleSubmit = () => {
    invitationEmailStore.sendInvitationEmail(
      companyId,
      $currentShareholderStore
    );
    toggleModal();
  };
</script>

<CustomTooltip tooltipTextStyle="width: 40vw;" size="large">
  <div slot="source">
    <button
      class="btn btn-sm btn-link font-weight-bold"
      type="button"
      on:click={toggleModal}
    >
      <i
        class="far fa-envelope fa-lg"
        data-testid="portal-invite-envelop-icon"
      />
      Send Portal Invite
    </button>
  </div>
  <span slot="htmlMarkup">
    This sends an automated email reminder to this contact, encouraging them to
    access your investor portal.
  </span>
</CustomTooltip>

<Modal
  centered
  large
  {isOpen}
  showDivider={false}
  close={() => toggleModal()}
  id="send-portal-invite-modal"
  class="text-left text-black"
>
  <div slot="title">
    <h5 class="" id="modalTitle">Send Portal Invite Email</h5>
  </div>
  <div slot="content" class="invitation-email">
    {#if openPreview}
      <PreviewInvitationEmail bind:openPreview />
    {:else}
      <InvitationEmail openCustomEmailEditor editorOnly compact />
      <div class="footer">
        <button
          type="button"
          class="btn btn-link btn-outline-primary"
          on:click={() => toggleModal()}>Cancel</button
        >
        <button
          type="button"
          class="btn btn-link btn-outline-primary mx-2"
          data-testid="preview-button"
          on:click={() => togglePreview()}>Preview</button
        >
        <button
          type="submit"
          class="btn btn-primary"
          data-testid="send-portal-invite-button"
          on:click={() => handleSubmit()}
        >
          Send
        </button>
      </div>
    {/if}
  </div>
</Modal>

<style lang="postcss">
  .invitation-email {
    margin-top: -2rem;
  }

  .footer {
    display: flex;
    justify-content: end;
  }
</style>
