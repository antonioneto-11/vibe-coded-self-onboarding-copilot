<script lang="ts">
  import {onMount} from 'svelte';
  import Table, {Row, Sort} from 'Components/Common/DataTable/Table.svelte';
  import {sortNumber, sortString} from 'Components/Common/DataTable/utility';
  import type {DataTable, Sorting} from 'Store/common/tablesStore';
  import {documentsStore} from 'Store/engage/issuer/CompanyDocumentsStore';
  import DownloadCountModal from 'Components/Company/Members/Documents/DownloadCountModal.svelte';
  import Dropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import {documentPreview} from 'Utility/companies/document/url';

  let rows: DataTable = [];
  const page: number = 0;
  const pageSize: number = 10;
  let loading: boolean = true;
  let showConfirmationModal: boolean = false;
  let currentDocumentId: number = null;
  let selectedDocument: string = '';
  let formData: FormData = new FormData();

  onMount(async () => {
    loading = true;
    rows = await documentsStore.getDocumentsByShareholder();
    loading = false;
  });

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const onSortNumber = (event: Sorting) => {
    event.detail.rows = sortNumber(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const openConfirmationModal = (id: number, name: string): void => {
    selectedDocument = name;
    currentDocumentId = id;
    showConfirmationModal = true;
  };

  const handleDocumentDelete = async (): Promise<void> => {
    loading = true;
    formData.append('document_id', currentDocumentId.toString());
    await documentsStore.deleteDocumentByMember(formData);
    rows = await documentsStore.getDocumentsByShareholder();
    showConfirmationModal = false;
    loading = false;
    formData = new FormData();
  };
</script>

<Table {loading} {page} {pageSize} {rows} let:rows={rows2}>
  <thead slot="head">
    <tr>
      <th>
        Headline
        <Sort key="title" on:sort={onSortString} />
      </th>
      <th>
        Download Count
        <Sort key="download_count" on:sort={onSortNumber} />
      </th>
      <th>
        Date Shared
        <Sort key="shared_at" on:sort={onSortString} />
      </th>
      <th>
        Date First Accessed
        <Sort key="first_accessed_at" on:sort={onSortString} />
      </th>
      <th />
    </tr>
  </thead>
  <tbody>
    {#each rows2 as row, index (row.id)}
      <Row {index}>
        <td data-label="title">
          <div
            class="btn btn-link"
            on:click={() => documentPreview(row.id)}
            on:keydown={() => documentPreview(row.id)}
            role="button"
            tabindex="0"
          >
            {row.title}
          </div>
        </td>
        <td data-label="download_count">
          <DownloadCountModal
            class="btn btn-link left"
            title={row.download_count}
            id={row.id}
          />
        </td>
        <td data-label="shared_at">{row.shared_at}</td>
        <td data-label="first_accessed_at">{row.first_accessed_at}</td>
        <td data-label="Actions" class="actions">
          <Dropdown>
            <div slot="buttons-list">
              <button
                class="btn btn-link btn-sm"
                on:click={() => openConfirmationModal(row.id, row.title)}
              >
                Delete
              </button>
            </div>
          </Dropdown>
        </td>
      </Row>
    {/each}
  </tbody>
</Table>
<ConfirmationModal
  bind:show={showConfirmationModal}
  bind:isButtonDisabled={loading}
  action={handleDocumentDelete}
  message={`Remove "${selectedDocument}" for this member?`}
/>
