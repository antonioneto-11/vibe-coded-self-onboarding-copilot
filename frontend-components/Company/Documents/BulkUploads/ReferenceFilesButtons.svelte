<script lang="ts">
  import UploadByDealModal from 'Components/Company/Documents/BulkUploads/UploadByDealModal.svelte';
  import DownloadIcon from 'Components/Common/icons/DownloadFile.svelte';
  import {currentCompany} from 'Store/companiesStore';
</script>

<div class="export-reference-box" data-testid="reference-files-buttons">
  <p class="reference-file-text">Export Reference File:</p>
  <div class="bulk-upload-buttons-container">
    <a
      class="reference-file-button shareholder-reference-button"
      href={`/companies/${$currentCompany.id}/documents/export_reference_file.csv`}
      data-testid="shareholder-reference"
    >
      <DownloadIcon />
      Shareholders reference file
    </a>
    <UploadByDealModal newLayout={true} />
  </div>
</div>

<style lang="postcss">
  .export-reference-box {
    margin: 1.5rem;
  }

  .reference-file-text {
    font-weight: 600;
    font-size: 1.25;
    line-height: 2rem;
    display: flex;
    align-items: center;
    text-align: center;
    color: #344054;
  }

  .reference-file-button {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0.75rem 1.25rem;
    width: 100%;
    height: 3rem;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    flex: auto;
    order: 0;
    flex-grow: 1;
    line-height: 1.5rem;
    color: #344054;

    &:hover {
      background: #2e9990;
      border: 1px solid #1c5c56;
      color: #ffffff;

      & :global(path) {
        stroke: #ffffff;
      }
    }

    & :global(svg) {
      margin-right: 0.5rem;
    }
  }

  .shareholder-reference-button {
    margin-right: 0.75rem;
  }

  .bulk-upload-buttons-container {
    display: flex;
  }

  @media screen and (max-width: 668px) {
    .bulk-upload-buttons-container {
      flex-direction: column;
    }

    .reference-file-button {
      margin-right: 0;
      margin-bottom: 0.75rem;
    }
  }
</style>
