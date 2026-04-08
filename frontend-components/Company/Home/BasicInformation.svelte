<script lang="ts">
  import EntityForm from 'Components/Companies/EntityForm.svelte';
  import {companyEntity} from 'Store/companiesStore';
  import type {BasicInformation} from 'Store/companiesStore';

  export let companyInfo: BasicInformation;

  const descriptionExist = companyInfo.description !== null;
  const replyEmailExist = companyInfo.reply_email !== null;
  const companyUrlExist = companyInfo.company_url !== null;
</script>

<div class="basic-information home-card" data-testid="basic-info-card">
  <div class="header">
    <h5 class="header-title">Basic Information</h5>
    <div class="header-actions">
      <EntityForm
        company={$companyEntity}
        title="Edit"
        icon="fas fa-fw fa-sm fa-edit"
        class="btn-sm btn-link font-weight-bold"
      />
    </div>
  </div>
  <div class="info">
    <div class="info-row">
      <strong>Entity Type</strong>
      {companyInfo.entity}
    </div>
    <div class="info-row">
      <strong>Name</strong>
      {companyInfo.name}
    </div>
    <div class="info-row">
      <strong>Equity Holder</strong>
      {companyInfo.equity_holder}
      <p class="info-row-hint">
        Equity holders of this entity will be referred to by this term.
      </p>
    </div>
    <div class="info-row">
      <strong>Description</strong>
      {#if descriptionExist}
        {companyInfo.description}
      {:else}
        <span class="info-row-alert" data-testid="empty-description"
          >None Provided</span
        >
        {#if companyInfo.user_is_admin}
          <p class="info-row-hint">
            Equity holders of this entity will be referred to by this term.
          </p>
        {/if}
      {/if}
    </div>
    <div class="info-row">
      <strong>Reply Email</strong>
      {#if replyEmailExist}
        {companyInfo.reply_email}
      {:else}
        <span class="info-row-alert" data-testid="empty-email"
          >None Provided</span
        >
        {#if companyInfo.user_is_admin}
          <p class="info-row-hint">
            Notification emails will use this email address in the reply-to
            field.
          </p>
        {/if}
      {/if}
    </div>
    <div class="info-row">
      <strong>Company URL</strong>
      {#if companyUrlExist}
        {companyInfo.company_url}
      {:else}
        <span class="info-row-alert" data-testid="empty-url">None Provided</span
        >
      {/if}
    </div>
  </div>
</div>

<style lang="postcss">
  .home-card {
    position: relative;
    display: -webkit-box;
    display: flex;
    flex-direction: column;
    background-color: #e7e5e4;
    border-radius: 0.25rem;
    padding: 1.25rem;
    word-wrap: break-word;
  }

  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .header-title {
    color: #857f7a !important;
    font-size: 1.25rem;
    font-weight: 700 !important;
  }

  .header-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .info-row {
    display: flex;
    flex-direction: column;
    color: #504c49;
    font-size: 1rem;
    line-height: 1.5;
    text-align: left;
    margin-bottom: 1rem;
  }

  .info-row-hint {
    color: #857f7a;
    font-size: 80%;
  }

  .info-row-alert {
    color: #e6b61a;
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
  }
</style>
