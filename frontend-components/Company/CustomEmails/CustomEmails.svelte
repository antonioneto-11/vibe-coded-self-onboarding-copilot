<script lang="ts">
  import SendEmail from 'Components/Common/icons/SendEmail.svelte';
  import {currentCompany} from 'Store/companiesStore';

  const createCustomEmailLink: string = `/companies/${$currentCompany.id}/custom_emails/new`;
</script>

<div data-testid="custom-emails-container">
  <div class="content-tab-header">
    <h2 class="title">Custom Emails</h2>
    <p class="subtitle">
      View history of custom emails sent from your Engage portal and send emails
      to your members.
    </p>
  </div>
  <div class="portals-container">
    <a
      class="btn btn-primary text-capitalize create-button"
      href={createCustomEmailLink}
      data-testid="new-custom-email-button"
    >
      <SendEmail />
      Create New Email
    </a>
  </div>
</div>

<style lang="postcss">
  .portals-container {
    margin-top: 1rem;
  }

  .content-tab-header {
    padding-bottom: 1.25rem;
    border-bottom: 0.065rem solid #eaecf0;
  }

  .create-button {
    & :global(svg) {
      margin-bottom: 0.2rem;
      margin-right: 0.645rem;
    }
  }
</style>
