<script lang="ts">
  import DownloadButton from 'Components/Engage/Common/DownloadButton.svelte';
  import type {CompanyDocument} from 'Store/engageStore';
  import {documentPreview} from 'Utility/companies/document/url';
  import {documentTypeLabel} from 'Utility/companies/engage/DocumentUtilities';

  export let investmentStatus: string = '';
  export let subscriptionAgreementUrl: string = '';
  export let volumeBonusDocumentUrl: string;
  export let summaryUrl: string = '';
  export let documents: Array<CompanyDocument> = [];
</script>

<div class="main-card__footer">
  <div class="footer-item">
    {#if investmentStatus === 'accepted'}
      <DownloadButton
        url={subscriptionAgreementUrl}
        label="Subscription Agreement"
      />

      {#if volumeBonusDocumentUrl}
        <DownloadButton
          url={volumeBonusDocumentUrl}
          label="Volume Bonus Document"
        />
      {/if}

      {#each documents as document}
        <div
          on:click={() => documentPreview(document.id)}
          on:keydown={() => documentPreview(document.id)}
          role="button"
          tabindex="0"
        >
          <DownloadButton
            url="#"
            label={documentTypeLabel(document.documentType)}
          />
        </div>
      {/each}
    {/if}
  </div>
  <div class="footer-item">
    <a class="footer-button last-item" href={summaryUrl}> View Summary </a>
  </div>
</div>

<style lang="postcss">
  .main-card__footer {
    position: relative;
    display: flex;
    justify-content: center;
    margin-bottom: 0.3rem;

    @media screen and (min-width: 768px) {
      justify-content: space-between;
      margin-bottom: 0;
    }
    @media screen and (max-width: 768px) {
      flex-direction: column;
    }

    &::before {
      position: absolute;
      content: '';
      top: -0.063rem;
      left: 0;
      width: 100%;
      height: 0.031rem;
      border-top: 0.063rem solid #f0f0f0;
      opacity: 1;
    }
  }

  .footer-item {
    margin-top: 1.188rem;
    display: flex;
  }

  .last-item {
    margin-right: 2.5rem;
  }
</style>
