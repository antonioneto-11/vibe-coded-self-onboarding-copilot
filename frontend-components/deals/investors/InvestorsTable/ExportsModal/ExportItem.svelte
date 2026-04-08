<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    deleteExport,
    type ExportListItem,
  } from 'Utility/deals/investors/exports';
  import {originURL} from 'Utility/fetchAuth';
  import {alertStore} from 'Store/LocalAlertStore';
  import {setMutation} from 'Utility/query';

  export let exportItem: ExportListItem;

  $: hasMultipleFiles = exportItem.files && exportItem.files.length > 1;
  $: formattedDate = new Date(exportItem.created_at).toLocaleDateString(
    'en-US',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }
  );

  const getStatusBadge = (
    state: string
  ): {semantic: 'brand' | 'warning' | 'error'; label: string} => {
    switch (state) {
      case 'complete':
        return {semantic: 'brand', label: 'Complete'};
      case 'processing':
        return {semantic: 'warning', label: 'Processing'};
      case 'failed':
        return {semantic: 'error', label: 'Failed'};
      default:
        return {semantic: 'warning', label: state};
    }
  };

  const deleteMutation = setMutation<void, Error, number>(
    ['exports'],
    (exportId: number) => deleteExport(exportId)
  );

  const handleDelete = () => {
    if ($deleteMutation.isPending) return;

    if (!confirm('Are you sure you want to delete this export?')) {
      return;
    }

    $deleteMutation.mutate(exportItem.id, {
      onError: err => {
        alertStore.setError(err);
      },
    });
  };

  const getDownloadUrl = (path: string): string => {
    return `${originURL}${path}`;
  };

  $: statusBadge = getStatusBadge(exportItem.state);
  $: deleting = $deleteMutation.isPending;
</script>

<div class="export-item">
  <div class="export-date">{formattedDate}</div>

  {#if hasMultipleFiles}
    <!-- Multi-part export -->
    {#each exportItem.files as file, index}
      <div class="export-row">
        <div class="export-info">
          <span class="export-title">
            {exportItem.title}
            <span class="file-index">{index + 1}</span>
            <span class="file-separator">/</span>
            <span class="file-total">{exportItem.files.length}</span>
          </span>
          <Badge
            semantic={statusBadge.semantic}
            size="sm"
            label={statusBadge.label}
          />
        </div>
        <div class="export-actions">
          {#if exportItem.state === 'complete'}
            <a
              href={getDownloadUrl(file.download_url)}
              target="_blank"
              rel="noreferrer noopener"
              title={file.filename}
            >
              <Button label="Download" size="sm" style="tonal" />
            </a>
          {:else if exportItem.state === 'processing'}
            <Spinner size="sm" />
          {/if}
        </div>
      </div>
    {/each}
    {#if exportItem.state === 'failed'}
      <div class="export-row">
        <div class="export-info" />
        <div class="export-actions">
          <Button
            label={deleting ? 'Deleting...' : 'Delete'}
            size="sm"
            style="outlined"
            leadingIcon="delete"
            disabled={deleting}
            on:click={handleDelete}
          />
        </div>
      </div>
    {/if}
  {:else}
    <!-- Single file export -->
    <div class="export-row">
      <div class="export-info">
        <span class="export-title">{exportItem.title}</span>
        <Badge
          semantic={statusBadge.semantic}
          size="sm"
          label={statusBadge.label}
        />
      </div>
      <div class="export-actions">
        {#if exportItem.state === 'complete' && exportItem.download_url}
          <a
            href={getDownloadUrl(exportItem.download_url)}
            target="_blank"
            rel="noreferrer noopener"
            title={exportItem.title}
          >
            <Button label="Download" size="sm" style="tonal" />
          </a>
        {:else if exportItem.state === 'processing'}
          <Spinner size="sm" />
        {/if}

        {#if exportItem.state === 'failed'}
          <Button
            label={deleting ? 'Deleting...' : 'Delete'}
            size="sm"
            style="outlined"
            leadingIcon="delete"
            disabled={deleting}
            on:click={handleDelete}
          />
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .export-item {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .export-date {
    font-size: 0.75rem;
    line-height: 1.125rem;
    font-weight: 500;
    color: #6d7e98;
    margin-bottom: 0.25rem;
  }

  .export-row {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .export-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    flex: 1;
    min-width: 0;
  }

  .export-title {
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 600;
    color: #4c5f7c;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .file-index {
    color: #4c5f7c;
  }

  .file-separator,
  .file-total {
    color: #667085;
  }

  .export-actions {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
  }

  .export-actions a {
    text-decoration: none;
  }
</style>
