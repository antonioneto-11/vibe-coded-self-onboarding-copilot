<script lang="ts">
  import type {CompanyDocument} from 'Store/engageStore';
  import {documentPreview} from 'Utility/companies/document/url';
  import Table from 'Components/Common/Table/Table.svelte';
  import Tooltip from './Tooltip.svelte';
  import DownloadButton from 'Components/Engage/Common/DownloadButton.svelte';
  import {
    documentTypeLabel,
    getHeadersAndDocuments,
  } from 'Utility/companies/engage/DocumentUtilities';

  export let documents: Array<CompanyDocument>;
  export let isStatements: boolean = false;
  export let newLayout: boolean = false;
  export let dataTestId: string = 'main-documents';

  // Determine headers and documents based on whether the component is used for displaying transaction statements
  const {defaultDealText, headers, filteredDocuments, mainTitle} =
    getHeadersAndDocuments(isStatements, documents);

  documents = filteredDocuments;
</script>

<div class="wrapper" class:new-layout={newLayout} data-testid={dataTestId}>
  <h2 class="title" class:new-layout={newLayout}>{mainTitle}</h2>
  {#if documents.length === 0}
    <span class="notice" class:new-layout={newLayout}
      >There are no documents to show.</span
    >
  {:else}
    <Table {headers}>
      {#each documents as document}
        <tr class="document-row" class:new-layout={newLayout}>
          <td class="document-data">
            <div
              on:click={() => documentPreview(document.id)}
              on:keydown={() => documentPreview(document.id)}
              role="button"
              tabindex="0"
            >
              <DownloadButton url="#" label={document.title} />
            </div>
            {#if document.share_document_text}
              <Tooltip tooltipText={document.share_document_text}>
                <i class="fas fa-info-circle tooltip-icon" />
              </Tooltip>
            {/if}
          </td>
          {#if isStatements}
            <td class="document-data">
              {documentTypeLabel(document.documentType)}
            </td>
          {/if}
          <td class="document-data">{document.deal || defaultDealText}</td>
          {#if !isStatements}
            <td class="document-data">
              {new Date(document.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </td>
          {/if}
        </tr>
      {/each}
    </Table>
  {/if}
</div>

<style lang="postcss">
  .wrapper {
    display: flow-root;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    margin-top: 1rem;
    margin-bottom: 1rem;
    background: white;
    padding-bottom: 1rem;
    border-radius: 0.25rem;

    & :global(th:first-child) {
      padding-left: 2rem;
    }

    &.new-layout {
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;

      & :global(th) {
        padding: 0.5rem 0 !important;
        text-wrap: nowrap;
        border-bottom: 1px solid var(--Gray-200, #eaecf0);
        color: var(--Gray-800, #1d2939);
        font-size: 0.875rem;
        font-style: normal;
        font-weight: 600;
        line-height: 1.5rem;
      }

      & :global(td) {
        padding: 0.5rem 0 !important;
        border: none;
        color: var(--Gray-700, #344054);
        font-size: 0.875rem;
        font-style: normal;
        font-weight: 500;
        vertical-align: middle;
        line-height: 1.5rem;
        width: auto !important;
      }

      & :global(table) {
        margin-bottom: 0;
        box-shadow: none;
      }
    }
  }

  .title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    color: #101828;
    margin-bottom: 0;
    padding: 1.625rem 1.5rem;

    &.new-layout {
      padding: 0.5rem 0;
      color: var(--Gray-800, #1d2939);
      font-size: 1.125rem;
      font-style: normal;
      font-weight: 600;
      line-height: 1.5rem;
    }
  }

  .document-row:last-of-type td:last-child {
    border-radius: 0 0 0.25rem 0;
  }

  .document-row:last-of-type td:first-child {
    border-radius: 0 0 0 0.25rem;
  }

  .document-data {
    width: 25%;
  }

  .document-data:first-of-type {
    width: 100%;
    display: flex;
    align-items: center;
    flex-direction: row;
    margin-top: -0.5px;
  }
  .document-data:last-of-type {
    width: 20%;
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    color: #262626;
    margin-top: 1.25rem;

    &.new-layout {
      margin-top: 0;
    }
  }

  .tooltip-icon {
    cursor: pointer;
    margin-left: 0.185rem;
  }
</style>
