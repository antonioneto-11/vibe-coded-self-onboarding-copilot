<script lang="ts">
  import {onMount} from 'svelte';
  import ChevronRightIcon from 'Components/Common/icons/ChevronRightIcon.svelte';
  import {bulkUploadFileList} from 'Store/engage/issuer/CompanyBulkUploadsStore';
  import FilesListModal from 'Components/Company/Documents/BulkUploads/FilesListModal.svelte';
  import {getElementById} from 'Utility/document';

  let badgesContainerWidth: number = 0;
  let filesShown: number;
  let fileNames: string;
  let filesOverFlow: boolean = false;
  let filesToShow: Array<File>;
  let extraFiles: string;
  let filesListModalOpen: boolean = false;

  const handleResize = () => {
    badgesContainerWidth = getElementById('badges-container')?.offsetWidth;
  };

  // Handling the visibility of the component like this to avoid issues with the screen size variables
  onMount(() => {
    handleContainerVisibility();
  });

  $: {
    handleContainerVisibility();
    initializeVariables();

    for (const file of $bulkUploadFileList) {
      fileNames = fileNames.concat(file.name);
      if (namesSize(fileNames, filesShown) > badgesContainerWidth) {
        filesOverFlow = true;
        break;
      } else {
        filesOverFlow = false;
        ++filesShown;
      }
    }

    hideOverFlowOnMobile();
    filesToShow = $bulkUploadFileList.slice(0, filesShown);
    extraFiles = `+${$bulkUploadFileList.length - filesShown}`;
  }

  const initializeVariables = () => {
    handleResize();
    fileNames = '';
    filesShown = 0;
  };

  const handleContainerVisibility = () => {
    if (getElementById('component-container')) {
      if ($bulkUploadFileList.length === 0) {
        getElementById('component-container').style.display = 'none';
      } else {
        getElementById('component-container').style.display = 'flex';
      }
    }
  };

  const namesSize = (names: string, filesShown: number): number => {
    return names.length * 8 + margin(filesShown);
  };

  const margin = (filesShown: number): number => {
    return filesShown * 22;
  };

  const hideOverFlowOnMobile = () => {
    if (window.innerWidth <= 668) {
      filesOverFlow = false;
    }
  };

  const toggleFilesListModal = (): void => {
    filesListModalOpen = !filesListModalOpen;
  };
</script>

<svelte:window on:resize={handleResize} />

<div class="wrapper" id="component-container" data-testid="files-badges">
  <div class="badges-container" id="badges-container">
    {#each filesToShow as file}
      <div class="badge">
        {file.name}
      </div>
    {/each}
    {#if filesOverFlow}
      <div class="badge" data-testid="extra-files">
        {extraFiles}
      </div>
    {/if}
  </div>
  <button type="button" class="button" on:click={toggleFilesListModal}>
    View all <ChevronRightIcon />
  </button>
  <FilesListModal {filesListModalOpen} toggleModal={toggleFilesListModal} />
</div>

<style lang="postcss">
  .wrapper {
    margin-top: 1rem;
    height: 1.75rem;
    display: flex;
  }

  .badges-container {
    display: flex;
    height: 1.75rem;
    width: 79%;
  }

  .badge {
    background-color: #eaf5f4;
    color: #257a73;
    text-align: center;
    font-size: 1rem;
    font-weight: 500;
    margin-right: 0.5rem;
    border-radius: 0.25rem;
    padding-top: 0.375rem;
    text-align: center;
    justify-content: center;
  }

  .button {
    border-radius: 0.25rem;
    border: 1px solid #d0d5dd;
    background: #fff;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    padding: 0.1rem 0.5rem;
    flex-direction: column;
    align-items: center;
    margin-left: auto;
    margin-right: 0;

    & > :global(svg) {
      width: 1rem;
      height: 1rem;
    }
  }

  @media screen and (max-width: 668px) {
    .button {
      width: 100%;
    }

    .badges-container {
      margin-bottom: 0.75rem;
      width: 100%;
    }

    .wrapper {
      flex-direction: column;
      margin-bottom: 4rem;
    }
  }
</style>
