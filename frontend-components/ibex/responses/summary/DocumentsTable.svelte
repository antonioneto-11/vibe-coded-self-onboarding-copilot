<script lang="ts">
  import type {Document} from 'Types/SummaryPage/document';
  import Table from 'Components/Common/Table/Table.svelte';
  import DocumentRow from './DocumentRow.svelte';
  import KebabDropdown from 'Components/Common/Dropdowns/KebabDropdown.svelte';

  export let documents: Array<Document> = [];
  export let headers = [
    {name: 'name', rowStyling: 'width: 50%;'},
    {name: 'date', rowStyling: 'width: 20%;'},
    {name: 'type', rowStyling: 'width: 30%;'},
  ];
  export let dropdownLinks = [
    {label: 'Upload additional document(s)', path: './documents'},
  ];
  export let requiresDocuments: boolean;
  export let footers = undefined;
</script>

<div data-testid="documents-table-component">
  <div id="doc-table">
    {#if requiresDocuments}
      <KebabDropdown {dropdownLinks} />
    {/if}
    <Table {headers} {footers} styling="table-layout: fixed;">
      {#if documents.length > 0}
        {#each documents as document}
          <tr>
            <DocumentRow {document} />
          </tr>
        {/each}
      {:else}
        <td colspan="3" class="empty-table"> No documents to show. </td>
      {/if}
    </Table>
  </div>

  <div id="doc-list" class="hidden">
    {#if documents.length > 0}
      {#each documents as document}
        <DocumentRow {document} />
      {/each}
    {:else}
      No documents to show.
    {/if}
  </div>
</div>

<style lang="scss">
  tr {
    color: grey;
  }

  .empty-table {
    color: grey;
    line-height: 5rem;
    text-align: center;
  }

  .hidden {
    display: none;
  }

  @media (max-width: 768px) {
    #doc-table {
      display: none;
    }

    #doc-list {
      display: block;
    }
  }
</style>
