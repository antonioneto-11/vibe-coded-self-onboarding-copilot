<script script lang="ts">
  import AlertCircle from 'Components/Common/icons/AlertCircle.svelte';
  import {getDetailsGroupedErrors} from 'Utility/companies/engage/DocumentUtilities';
  import type {
    BulkUploadResponse,
    GroupedDetails,
    BulkUploadError,
  } from 'Utility/companies/engage/DocumentUtilities';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {currentCompany} from 'Store/companiesStore';

  export let bulkUpload: BulkUploadResponse;

  let errorStatuses: GroupedDetails[] = null;

  const bulkErrors: BulkUploadError[] = [];

  const setBulkUploadErrors = async () => {
    errorStatuses = await getDetailsGroupedErrors(
      $currentCompany.id,
      bulkUpload.id
    );
    errorStatuses = errorStatuses?.filter(
      detailStatus => detailStatus.total > 0
    );
    setDetails(errorStatuses);
  };

  const setDetails = (errorStatuses: GroupedDetails[]) => {
    errorStatuses?.forEach(error => {
      const failedDetails = error.data.items.map(detail => detail.file_name);
      bulkErrors.push({
        title: error.readable_status,
        items: failedDetails.slice(0, 50),
        total: error.total,
      });
    });
  };
</script>

<div class="bulk-upload-errors">
  {#await setBulkUploadErrors()}
    <Spinner />
  {:then}
    {#if bulkErrors.length}
      <div data-testId="upload-errors-list">
        {#each bulkErrors as errorItem}
          <div class="error-container">
            <div class="error-title">
              <AlertCircle /><span class="title"
                >{errorItem.total} {errorItem.title}</span
              >
            </div>
            <div class="files-container">
              {#each errorItem.items as error}
                <span class="filename">{error}</span>
              {/each}
              {#if errorItem.total > errorItem.items.length}
                <span class="filename"
                  >{`(+${errorItem.total - errorItem.items.length})`}</span
                >
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div>There are no errors to show</div>
    {/if}
  {/await}
</div>

<style lang="postcss">
  .bulk-upload-errors {
    & :global(.spinner-container) {
      min-height: unset;
    }

    & :global(.spinner) {
      border-top-width: 0.2rem;
      border-right-width: 0.2rem;
      border-bottom-width: 0.2rem;
      border-left-width: 0.2rem;
      margin-right: 0.5rem;
      height: 1.313rem;
      width: 1.313rem;
    }
  }

  .error-title {
    display: flex;
    color: #b42318;
    font-weight: 500;
    margin-top: 1.25rem;
  }

  .title {
    margin-left: 0.25rem;
  }

  .error-container {
    display: flex;
    flex-direction: column;
    border-top: 1px solid #eaecf0;
    padding-bottom: 1.25rem;
    word-break: break-all;

    &:first-of-type {
      border-top: none;

      & .error-title {
        margin-top: 0;
      }
    }

    &:last-of-type {
      padding-bottom: 0.625rem;
    }
  }

  .filename {
    color: #475467;
    font-weight: 500;
    line-height: 1.5rem;
    margin-right: 1rem;
    margin-bottom: 0.5rem;
  }

  .files-container {
    display: flex;
    flex-wrap: wrap;
    margin-top: 0.625rem;
  }
</style>
