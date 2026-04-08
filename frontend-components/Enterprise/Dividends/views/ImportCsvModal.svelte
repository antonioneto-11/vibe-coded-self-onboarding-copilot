<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {Badge} from 'Catalyst/components/Badge';
  import {Card} from 'Catalyst/components/Card';
  import FileDropZone from 'Catalyst/components/FileDropZone/FileDropZone.svelte';
  import {importCsv} from 'Utility/enterprises/dividends/api';
  import type {CsvImportResult} from 'Utility/enterprises/dividends/types';
  import {alertStore} from 'Store/LocalAlertStore';

  export let open = false;
  export let companyId: number;
  export let roundId: number;
  export let onClose: () => void = () => {};
  export let onImported: () => void = () => {};

  let file: File | null = null;
  let previewResult: CsvImportResult | null = null;
  let isUploading = false;
  let isConfirming = false;
  let step: 'upload' | 'preview' = 'upload';
  let fileDropZone: FileDropZone;

  const resetState = () => {
    file = null;
    previewResult = null;
    isUploading = false;
    isConfirming = false;
    step = 'upload';
    fileDropZone?.reset();
  };

  const handleClose = () => {
    resetState();
    open = false;
    onClose();
  };

  const handlePreview = async () => {
    if (!file) return;

    isUploading = true;
    try {
      previewResult = await importCsv(companyId, roundId, file, false);
      step = 'preview';
    } catch (error) {
      alertStore.setError(
        error instanceof Error
          ? error
          : new Error('Failed to validate CSV file.')
      );
    } finally {
      isUploading = false;
    }
  };

  const handleConfirm = async () => {
    if (!file) return;

    isConfirming = true;
    try {
      const result = await importCsv(companyId, roundId, file, true);
      if (result.error_count === 0) {
        alertStore.setAlert({
          type: 'success',
          message: `Imported ${result.payments_created} payments successfully.`,
        });
        resetState();
        onImported();
      } else {
        alertStore.setError(
          new Error(`Import completed with ${result.error_count} errors.`)
        );
        previewResult = result;
      }
    } catch (error) {
      alertStore.setError(
        error instanceof Error ? error : new Error('Failed to import CSV.')
      );
    } finally {
      isConfirming = false;
    }
  };
</script>

<Modal
  bind:open
  title="Import Dividend Payments from CSV"
  size="md"
  on:close={handleClose}
>
  <div slot="body" class="px-6 pb-6 pt-2">
    {#if step === 'upload'}
      <div class="flex flex-col gap-4">
        <p class="text-sm text-neutral-700 m-0 leading-relaxed">
          Upload a CSV or XLSX file with dividend payment data.
        </p>
        <FileDropZone
          bind:this={fileDropZone}
          accept=".csv,.xlsx"
          bind:file
          hint="CSV or XLSX"
          testId="csv-file-input"
        />
      </div>
    {:else if step === 'preview' && previewResult}
      <div class="flex flex-col gap-4">
        <Card elevation={0}>
          <div class="grid grid-cols-2 gap-3 p-4">
            <div class="flex justify-between items-center">
              <span class="text-sm text-neutral-500">Total rows:</span>
              <Badge
                label={String(previewResult.total_count)}
                semantic="neutral"
                size="sm"
              />
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-neutral-500">
                Payments to create:
              </span>
              <Badge
                label={String(previewResult.payments_created)}
                semantic="success"
                size="sm"
              />
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-neutral-500">Errors:</span>
              <Badge
                label={String(previewResult.error_count)}
                semantic={previewResult.error_count > 0 ? 'error' : 'neutral'}
                size="sm"
              />
            </div>
            <div class="flex justify-between items-center">
              <span class="text-sm text-neutral-500">Status:</span>
              <span class="text-sm font-semibold text-neutral-900">
                {previewResult.status}
              </span>
            </div>
          </div>
        </Card>

        {#if previewResult.error_count > 0 && previewResult.error_details}
          <div class="bg-red-50 border border-red-200 rounded-lg p-4">
            <h6 class="text-sm font-semibold text-red-700 m-0 mb-2">
              Validation Errors
            </h6>
            <div class="flex flex-col gap-1 max-h-[200px] overflow-y-auto">
              {#if Array.isArray(previewResult.error_details)}
                {#each previewResult.error_details as error}
                  <div class="text-[0.8125rem] text-red-800">
                    <span>
                      {typeof error === 'string'
                        ? error
                        : JSON.stringify(error)}
                    </span>
                  </div>
                {/each}
              {:else}
                <div class="text-[0.8125rem] text-red-800">
                  <span>{JSON.stringify(previewResult.error_details)}</span>
                </div>
              {/if}
            </div>
          </div>
        {/if}
      </div>
    {/if}
  </div>

  <div slot="footer">
    {#if step === 'upload'}
      <Button
        label="Cancel"
        style="outlined"
        semantic="neutral"
        size="md"
        on:click={handleClose}
      />
      <Button
        label={isUploading ? 'Validating...' : 'Validate File'}
        size="md"
        disabled={!file || isUploading}
        on:click={handlePreview}
        data-testid="csv-preview-btn"
      />
    {:else}
      <Button
        label="Back"
        style="outlined"
        semantic="neutral"
        size="md"
        on:click={() => {
          step = 'upload';
          previewResult = null;
        }}
      />
      <Button
        label={isConfirming
          ? 'Importing...'
          : `Confirm Import (${previewResult?.payments_created || 0} payments)`}
        size="md"
        disabled={isConfirming ||
          !previewResult ||
          previewResult.error_count > 0}
        on:click={handleConfirm}
        data-testid="csv-confirm-btn"
      />
    {/if}
  </div>
</Modal>
