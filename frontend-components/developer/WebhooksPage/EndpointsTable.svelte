<script lang="ts">
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import {
    webhookSubscriptionsStore,
    type WebhookSubscriptionsState,
  } from 'Store/developer/webhookSubscriptionsStore';

  import CreateNewEndpoint from './CreateNewEndpoint.svelte';
  import TableItem from './TableItem.svelte';

  // Reactive access to store values with proper typing
  $: store = $webhookSubscriptionsStore as WebhookSubscriptionsState;
  $: pagination = store.pagination;
  $: perPage = pagination.per_page || 15;

  const loadPage = async (page: number) => {
    await webhookSubscriptionsStore.loadWebhookEndpoints(page, perPage);
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= pagination.total_pages) {
      loadPage(page);
    }
  };

  const nextPage = () => goToPage(pagination.current_page + 1);
  const prevPage = () => goToPage(pagination.current_page - 1);
</script>

{#await webhookSubscriptionsStore.loadWebhookEndpoints(1, 15)}
  <LoadingSpinner />
{:then}
  <table class="table table-bordered">
    <tbody>
      <tr>
        <CreateNewEndpoint />
      </tr>
      <tr class="table-active text-muted">
        <th> Endpoint Name </th>
        <th> Linked Deals </th>
        <th> Endpoint Status </th>
        <th> Payload URL </th>
        <th />
      </tr>

      {#if store.loading}
        <tr>
          <td colspan="5">
            <LoadingSpinner />
          </td>
        </tr>
      {:else}
        {#each store.subscriptions as endpoint}
          <TableItem {endpoint} />
        {/each}
        {#if store.subscriptions.length === 0}
          <tr>
            <td colspan="5"> No Created Endpoints </td>
          </tr>
        {/if}
      {/if}
    </tbody>
  </table>

  <!-- Pagination Controls -->
  {#if pagination.total_pages > 1}
    <nav aria-label="Webhook subscriptions pagination">
      <ul class="pagination justify-content-center">
        <li class="page-item {pagination.current_page === 1 ? 'disabled' : ''}">
          <button
            class="page-link"
            on:click={prevPage}
            disabled={pagination.current_page === 1}
          >
            Previous
          </button>
        </li>

        {#each Array.from({length: $webhookSubscriptionsStore.pagination.total_pages}, (_, i) => i + 1) as page}
          <li
            class="page-item {pagination.current_page === page ? 'active' : ''}"
          >
            <button class="page-link" on:click={() => goToPage(page)}>
              {page}
            </button>
          </li>
        {/each}

        <li
          class="page-item {pagination.current_page === pagination.total_pages
            ? 'disabled'
            : ''}"
        >
          <button
            class="page-link"
            on:click={nextPage}
            disabled={pagination.current_page === pagination.total_pages}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>

    <div class="text-center text-muted">
      Showing {(pagination.current_page - 1) * pagination.per_page + 1}
      to {Math.min(
        pagination.current_page * pagination.per_page,
        pagination.total_count
      )}
      of {pagination.total_count} entries
    </div>
  {/if}
{/await}

<style>
  th {
    border: 0;
  }

  .page-link {
    cursor: pointer;
  }

  .page-item.disabled .page-link {
    cursor: not-allowed;
  }
</style>
