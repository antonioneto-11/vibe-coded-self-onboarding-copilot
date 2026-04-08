<script>
  import Section from 'Components/AgreementTab/OfferingDetails/locals/Section.svelte';

  export let dealId = '';

  const agreementUrl = `/deals/${dealId}/agreement/blank`;
</script>

<Section title="Deals agreement">
  <div class="inner-container">
    <div class="content">
      <div class="title-container">
        <div class="title">Agreement document (PDF)</div>
        <a
          href={agreementUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="preview-button"
        >
          Preview
        </a>
      </div>
    </div>
    <hr />
  </div>
</Section>

<style lang="scss">
  .inner-container {
    display: flex;
    padding: 24px 0px;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    align-self: stretch;

    border-radius: 8px;
    border: 1px solid var(--Gray-blue-100, #eaecf5);
    background: var(--Gray-25, #fcfcfd);
  }

  .content {
    display: flex;
    padding: 0px 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--2, 8px);
    align-self: stretch;
  }

  hr {
    height: 1px;
    align-self: stretch;
    fill: #e0e9fa;
  }

  .title-container {
    display: flex;
    align-items: center;
    gap: var(--4, 16px);
    align-self: stretch;

    padding-bottom: 20px;
    border-bottom: 1px solid #e0e9fa;
  }

  .title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 4px;
    flex: 1 0 0;
    align-self: stretch;

    color: var(--Gray-900, #101828);

    /* Text lg/Medium */
    font-size: 18px;
    font-style: normal;
    font-weight: 500;
    line-height: 28px; /* 155.556% */
  }

  .preview-button {
    display: flex;
    padding: 8px 16px;
    justify-content: center;
    align-items: center;
    gap: 8px;

    border-radius: 999px;
    background: #d5efec;
  }
</style>
