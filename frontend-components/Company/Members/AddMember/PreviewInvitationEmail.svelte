<script lang="ts">
  import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
  import {currentShareholderStore as currentShareholder} from 'Store/engage/issuer/ShareholdersStore';
  import {replaceTags} from 'Utility/replaceTags';

  export let openPreview: boolean = false;
  export let showReturnButton: boolean = true;

  const togglePreview = (): void => {
    openPreview = !openPreview;
  };

  const handleReplaceTags = (content: string): string => {
    if ($currentShareholder.first_name && $currentShareholder.last_name) {
      const memberName = `${$currentShareholder.first_name} ${$currentShareholder.last_name}`;
      return replaceTags(/\[member_name\]/g, content, memberName);
    }
    return content;
  };
</script>

<div class="preview" data-testid="preview-email">
  <b>Subject:</b>
  {handleReplaceTags($invitationEmailStore.subject)}

  <div class="header">
    {@html $invitationEmailStore.header}
  </div>
  <div>
    {@html handleReplaceTags($invitationEmailStore.body)}
  </div>
  <div class="footer">
    {@html $invitationEmailStore.footer}
  </div>
</div>

{#if showReturnButton}
  <div class="preview-email-container" data-testid="preview-email-container">
    <div class="modal-footer-sh">
      <button
        type="button"
        class="btn btn-primary mx-2"
        data-testid="return-button"
        on:click={() => togglePreview()}>Return</button
      >
    </div>
  </div>
{/if}

<style>
  .modal-footer-sh {
    display: flex;
    justify-content: end;
    background-color: #fff;
  }

  .header {
    display: flex;
    justify-content: start;
    padding-top: 2rem;
    border-top: 1px solid #e5e5e5;
    margin: 1rem 0;
  }

  .preview {
    display: flex;
    flex-direction: column;
    justify-content: start;
    margin: 1rem;
    padding: 1rem;
    border: 1px solid #d0d5dd;
    border-radius: 4px;
  }
</style>
