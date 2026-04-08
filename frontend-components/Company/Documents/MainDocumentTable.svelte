<script lang="ts">
  import {onMount} from 'svelte';
  import {documentsStore} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {Rows, Sorting} from 'Store/common/tablesStore';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import DocumentPreview from 'Components/Company/Documents/DocumentPreview.svelte';
  import UpdateDocument from 'Components/Company/Documents/UpdateDocument.svelte';
  import Table, {
    Pagination,
    Row,
    Search,
  } from 'Components/Common/DataTable/Table.svelte';
  import Sort from 'Components/Common/DataTable/Sort.svelte';
  import PageSize from 'Components/Common/DataTable/PageSize.svelte';
  import {documentPreview} from 'Utility/companies/document/url';
  import UploadDocumentForm from 'Components/Company/Documents/UploadDocumentForm.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Dropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import {sortString} from 'Components/Common/DataTable/utility';
  import {humanDate} from 'Utility/formatters/dates';
  import {documentTypeLabel} from 'Utility/companies/engage/DocumentUtilities';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {newStyleStore} from 'Store/newStyleStore';

  let rows: Array<Rows> = [];
  let page: number = 0;
  const pageIndex: number = 0;
  let pageSize: number = 10;
  const message: string = 'Are you sure to delete this Document?';

  let loading: boolean = true;
  let rowsCount: number = 0;
  let text: string = '';
  let sorting: {key: string; dir: string} = {
    key: 'id',
    dir: 'desc',
  };
  let currentDocumentId: number = 0;
  let showConfirmationModal: boolean = false;
  const updateableStatus: string[] = ['draft', 'scheduled'];

  const openConfirmationModal: Function = (id: number): void => {
    currentDocumentId = id;
    showConfirmationModal = true;
  };

  onMount(async () => {
    loading = true;
    await load(page);
    loading = false;
  });

  const handleDelete = async (): Promise<void> => {
    loading = true;
    await documentsStore.deleteDocument(currentDocumentId);
    showConfirmationModal = false;
    await load(page);
    loading = false;
  };

  const load = async (_page: number): Promise<void> => {
    loading = true;
    await documentsStore.getDocumentsResources(
      _page,
      pageSize,
      text,
      sorting.key,
      sorting.dir
    );
    loading = false;
  };

  $: {
    if (typeof $documentsStore !== 'undefined') {
      rows = $documentsStore.rows;
      rowsCount = $documentsStore.rowsCount;
    }
  }

  const onPageChange = (event: CustomEvent): void => {
    load(event.detail.page);
    page = event.detail.page;
  };

  const onSearch = async (event: CustomEvent): Promise<void> => {
    text = event.detail.text;
    await load(page);
    page = 0;
  };

  const onSort = async (event: CustomEvent): Promise<void> => {
    sorting = {dir: event.detail.dir, key: event.detail.key};
    page = 0;
    await load(page);
  };

  const onSortString = (event: Sorting) => {
    event.detail.rows = sortString(
      event.detail.rows,
      event.detail.dir,
      event.detail.key
    );
  };

  const pageSizes: number[] = [10, 20, 50];
</script>

<div class="table-content">
  <Table {loading} {rows} {pageIndex} {pageSize} let:rows={rows2}>
    <div slot="top">
      {#if $newStyleStore}
        <div class="new-table-top">
          <div class="search-with-buttons">
            <Search on:search={onSearch} />
            <UploadDocumentForm />
          </div>
          <Pagination
            {page}
            {pageSize}
            count={rowsCount - 1}
            serverSide={true}
            on:pageChange={onPageChange}
          />
        </div>
      {:else}
        <div class="group top-wrapper">
          <UploadDocumentForm />
          <Search on:search={onSearch} />
        </div>
      {/if}
    </div>
    <thead slot="head">
      <tr>
        <th style={$newStyleStore ? 'min-width: 16rem' : ''}>
          File
          <Sort key="title" on:sort={onSort} />
        </th>
        <th>
          Date uploaded
          <Sort key="created_at" on:sort={onSort} />
        </th>
        <th>
          Uploaded by
          <Sort key="updatedBy" on:sort={onSortString} />
        </th>
        <th>
          Document type
          <Sort key="document_type" on:sort={onSort} />
        </th>
        <th>
          Status
          <Sort key="state" on:sort={onSort} />
        </th>
        <th />
      </tr>
    </thead>
    <tbody>
      {#each rows2 as row, index (row)}
        <Row {index}>
          <td data-label="title">
            <div class="title">
              {#if updateableStatus.includes(row.status)}
                <UpdateDocument document={row} />
              {:else}
                <DocumentPreview document={row} />
              {/if}
              <span>{row.fileName}</span>
            </div>
          </td>
          <td data-label="share_at">{humanDate(row.createdAt)}</td>
          <td data-label="updatedBy">{row.updatedBy}</td>
          <td data-label="document_type">
            {documentTypeLabel(row.documentType)}
          </td>
          <td data-label="status">
            {#if row.status === 'draft'}
              <Badge text={'Draft'} type={'gray'} />
            {:else if row.status === 'shared'}
              <Badge text={'Shared'} type={'success'} />
            {:else if row.status === 'scheduled'}
              <Badge text={'Scheduled'} type={'blue'} />
            {/if}
          </td>
          <td data-label="Actions" class="actions">
            {#if $newStyleStore}
              <CatalystApp>
                <IconButton icon="more_vert" size="sm" />
                <Menu style="default">
                  <MenuItemDefault
                    label="Download"
                    on:click={() => documentPreview(row.id)}
                  />
                  <MenuItemDefault
                    label="Remove"
                    on:click={openConfirmationModal(row.id)}
                  />
                </Menu>
              </CatalystApp>
            {:else}
              <Dropdown>
                <div slot="buttons-list" class="buttons-list">
                  <button
                    class="btn btn-link btn-sm"
                    on:click={() => documentPreview(row.id)}
                  >
                    Download
                  </button>
                  <button
                    class="btn btn-link btn-sm"
                    on:click={openConfirmationModal(row.id)}
                  >
                    Remove
                  </button>
                </div>
              </Dropdown>
            {/if}
          </td>
        </Row>
      {/each}
    </tbody>
    <div slot="bottom" class="slot-bottom">
      {#if !$newStyleStore}
        <PageSize
          {pageSizes}
          on:load={() => load(page)}
          bind:page
          bind:pageSize
          bind:rowsCount
        />

        <Pagination
          {page}
          {pageSize}
          count={rowsCount - 1}
          serverSide={true}
          on:pageChange={onPageChange}
        />
      {/if}
    </div>
  </Table>
</div>
<ConfirmationModal
  bind:show={showConfirmationModal}
  bind:isButtonDisabled={loading}
  action={handleDelete}
  {message}
/>

<style lang="postcss">
  .new-table-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    & .search-with-buttons {
      display: flex;
      align-items: center;
    }
  }

  .group {
    clear: both;
    display: flex;
    position: relative;
    align-items: stretch;
    justify-content: space-between;
    flex-direction: column;

    @media screen and (min-width: 576px) {
      align-items: start;
    }

    @media screen and (min-width: 767px) {
      flex-direction: row;
      align-items: center;
    }
  }

  .top-wrapper {
    & :global(.search) {
      padding-right: 0;
      max-width: 100%;

      @media screen and (min-width: 768px) {
        padding-right: 1rem;
        max-width: 20rem;
      }

      @media screen and (min-width: 992px) {
        width: max-content;
      }

      @media screen and (min-width: 1200px) {
        width: 100%;
      }
    }

    & :global(.search-input) {
      margin-left: 0;

      @media screen and (min-width: 768px) {
        margin-left: 1rem;
      }
    }
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .table-content {
    & :global(td) {
      min-height: 3rem;
    }

    & :global([data-label='status'] .custom-badge) {
      float: right;
    }

    @media screen and (min-width: 768px) {
      & :global([data-label='status'] .custom-badge) {
        float: none;
      }
    }
  }

  .title {
    display: flex;
    flex-direction: column;
    color: #101828;
    font-weight: 500;

    & span {
      color: #667085;
      max-width: 30rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
  .slot-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 0.065rem solid #eaecf0;
    border-radius: 0 0 0.25rem 0.25rem;
    padding: 0.75rem 1.5rem 1rem;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 10%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 6%);
    background: #ffffff;
    border-top: none;
  }

  @media screen and (max-width: 1050px) {
    .slot-bottom {
      flex-direction: column;
    }
  }

  .buttons-list {
    width: 6.5rem;
  }
</style>
