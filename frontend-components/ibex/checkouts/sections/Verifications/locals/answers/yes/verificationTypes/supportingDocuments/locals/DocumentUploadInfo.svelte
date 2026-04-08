<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Icon} from 'Catalyst/components/Icon';

  const acceptableDocuments: string[] = [
    'Bank statements',
    'Brokerage account statements',
    'IRA account statements',
    'Cryptocurrency account statements',
    'Any other document showing your marketable assets',
  ];
</script>

<Card class="py-4 px-4" data-testid="document-upload-info-container">
  <div
    class="document-upload-info-header"
    data-testid="document-upload-info-header"
  >
    <span>Please upload</span>
    <span class="document-upload-info-header-highlight">any one</span>
    <span>of the following</span>
    <div>acceptable documents in your name include:</div>
  </div>

  <div class="document-upload-info-documents-list">
    {#each acceptableDocuments as document}
      <div class="document-upload-info-document-item">
        <span class="document-upload-info-icon">
          <Icon density="compact" name="check_circle" size="20dp" filled />
        </span>
        <span class="document-upload-info-document-icon">
          {document}
        </span>
      </div>
    {/each}
  </div>

  <Card class="p-4" data-testid="document-upload-info-alert">
    <div class="document-upload-info-alert">
      <div class="document-upload-info-alert-icon">
        <Icon density="default" name="info" size="20dp" />
      </div>
      <div class="document-upload-info-alert-text">
        Document(s) indicating your net worth exceeds $1M USD either
        individually or together with your spouse - must be dated within the
        past 90 days of the date of the request.
      </div>
    </div>
  </Card>
</Card>

<style lang="scss">
  .document-upload-info-header {
    margin-bottom: 0.5rem;
    color: var(--palettes-neutral-700, #475467);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .document-upload-info-header-highlight {
    color: var(--palettes-neutral-900, #1d2939);
    font-style: italic;
  }

  .document-upload-info-documents-list {
    margin-bottom: 1rem;
  }

  .document-upload-info-document-item {
    display: flex;
    margin-bottom: 0.5rem;
  }

  .document-upload-info-icon {
    color: var(--palettes-brand-color-400, #29a197);
    margin-right: 0.5rem;
    margin-top: 0.125rem;
  }

  .document-upload-info-document-icon {
    color: var(--palettes-neutral-575, #667085);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .document-upload-info-alert {
    display: flex;
  }

  .document-upload-info-alert-icon {
    color: var(--palettes-neutral-700, #475467);
    margin-right: 0.75rem;
  }

  .document-upload-info-alert-text {
    color: var(--palettes-neutral-800, #344054);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }
</style>
