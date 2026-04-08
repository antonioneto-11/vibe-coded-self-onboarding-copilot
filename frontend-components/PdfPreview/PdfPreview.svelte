<script lang="ts">
  import mobile from 'is-mobile';
  // @ts-expect-error pdfjs-dist/build/pdf has no type declarations
  import * as pdfjs from 'pdfjs-dist/build/pdf';
  // @ts-expect-error pdfjs-dist/web/pdf_viewer has no type declarations
  import * as pdfjsViewer from 'pdfjs-dist/web/pdf_viewer';
  import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
  import printJS from 'print-js-updated';
  import {createEventDispatcher, onMount} from 'svelte';
  import api from 'Utility/api';
  import {ApiTarget} from 'Types/api';
  import {getElementById} from 'Utility/document';
  import MinusIcon from 'Components/Common/icons/Pdf/MinusIcon.svelte';
  import PlusIcon from 'Components/Common/icons/Pdf/PlusIcon.svelte';
  import DownloadIcon from 'Components/Common/icons/Pdf/DownloadIcon.svelte';
  import PrintIcon from 'Components/Common/icons/Pdf/PrintIcon.svelte';
  import XMarkIcon from 'Components/Common/icons/Pdf/XMarkIcon.svelte';

  const MAX_ZOOM = 6;
  const ZOOM_STEP = 0.5;

  export let loadingText = 'Loading document...';
  export let src: string;
  export let title = 'Document';
  export let apiLoad: boolean = false;

  let currentZoom = 0;
  let document = null;
  let isLoadingSpinnerVisible = true;
  let loadingTask = null;
  let viewer = null;
  let fileBlob: File;

  /* Explanation: https://dealmakerns.atlassian.net/browse/DMD-4578?focusedCommentId=27211 */
  const isDesktop = !mobile({tablet: true});

  $: isCompletelyZoomedOut = currentZoom <= 0;
  $: isCompletelyZoomedIn = currentZoom >= MAX_ZOOM;

  const dispatch = createEventDispatcher();

  const zoomOut = () => {
    viewer.currentScaleValue = viewer.currentScale - ZOOM_STEP + '';
    currentZoom--;
  };

  const zoomIn = () => {
    viewer.currentScaleValue = viewer.currentScale + ZOOM_STEP + '';
    currentZoom++;
  };

  const downloadDocument = () => {
    const anchor = window.document.createElement('a');

    if (apiLoad) {
      if (!fileBlob) return;

      anchor.href = URL.createObjectURL(fileBlob);
      anchor.download = fileBlob.name;
    } else {
      anchor.download = '';
      anchor.href = src;
    }

    anchor.click();
  };

  const printDocument = () => {
    printJS(src);
  };

  const closeDocument = () => {
    loadingTask?.destroy();
    document?.destroy();

    enableBodyScroll();

    dispatch('close');
  };

  const disableBodyScroll = () => {
    window.document.body.style.overflow = 'hidden';
  };

  const enableBodyScroll = () => {
    window.document.body.style.overflow = 'auto';
  };

  const handleError = (error: Error) => {
    console.error(error);

    dispatch('error', error);
  };

  onMount(async () => {
    disableBodyScroll();

    try {
      pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker;

      const eventBus = new pdfjsViewer.EventBus();
      const linkService = new pdfjsViewer.PDFLinkService();

      viewer = new pdfjsViewer.PDFViewer({
        container: getElementById('viewer-container') as HTMLDivElement,
        eventBus,
        l10n: pdfjsViewer.NullL10n,
        linkService,
      });

      eventBus.on('pagesinit', () => {
        viewer.currentScaleValue = 'auto';
      });

      if (apiLoad) {
        fileBlob = await api.getFile(ApiTarget.V1, src);
        /*
          isEvalSupported: false to avoid this vulnerability https://security.snyk.io/vuln/SNYK-JS-PDFJSDIST-6810403
          Could not update to 4.x.xx versions, because of compatibility issues with Safari < 17.4 and the polyfilled legacy
          build folders not working correctly with vite (issue was only locally with HMR).
         */
        // TODO: update pdfjs package when the compatibility issues with Safari or legacy are remedied.
        loadingTask = pdfjs.getDocument({
          data: await fileBlob.arrayBuffer(),
          isEvalSupported: false,
        });
      } else {
        loadingTask = pdfjs.getDocument({
          url: src,
          isEvalSupported: false,
        });
      }

      document = await loadingTask.promise;

      viewer.setDocument(document);
    } catch (error) {
      if (error instanceof Error) {
        handleError(error);
      }
    } finally {
      isLoadingSpinnerVisible = false;
    }
  });
</script>

<div class="overlay" data-testid="pdf-preview">
  <div class="title-container">
    <h2 class="title" data-testid="pdf-preview-title">{title}</h2>
    <button
      class="toolbar-button"
      on:click={closeDocument}
      data-testid="pdf-preview-close-button"
    >
      <XMarkIcon />
    </button>
  </div>
  <div class="toolbar">
    <button
      class="toolbar-button"
      disabled={isLoadingSpinnerVisible || isCompletelyZoomedOut}
      on:click={zoomOut}
    >
      <MinusIcon />
    </button>
    <button
      class="toolbar-button"
      disabled={isLoadingSpinnerVisible || isCompletelyZoomedIn}
      on:click={zoomIn}
    >
      <PlusIcon />
    </button>
    <button
      class="toolbar-button"
      disabled={isLoadingSpinnerVisible}
      on:click={downloadDocument}
    >
      <DownloadIcon />
    </button>
    {#if isDesktop}
      <button
        class="toolbar-button"
        disabled={isLoadingSpinnerVisible}
        on:click={printDocument}
      >
        <PrintIcon />
      </button>
    {/if}
  </div>
  {#if isLoadingSpinnerVisible}
    <div class="loading-container" data-testid="pdf-preview-loading">
      <div class="loading-spinner" role="status" />
      <div class="loading-text" data-testid="pdf-preview-loading-text">
        {loadingText}
      </div>
    </div>
  {/if}
  <div
    id="viewer-container"
    class="viewer-container"
    hidden={isLoadingSpinnerVisible}
    data-testid="viewer-container"
  >
    <div id="viewer" class="pdfViewer" />
  </div>
</div>

<style lang="postcss">
  .overlay {
    background-color: rgba(0, 0, 0, 0.4);
    padding: 0;
    inset: 0;
    position: fixed;
    z-index: 999999999;

    @media screen and (min-width: 768px) {
      padding: 1rem 1rem 0; /* 16px 16px 0 */
    }
  }

  .title-container {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 3.25rem; /* 52px */
    justify-content: space-between;
    padding: 0 1rem 0 1.5rem; /* 0 16px 0 24px */

    & > button {
      color: #667085;

      &:hover {
        background-color: #eaecf0;
      }
    }
  }

  .title {
    color: #101828;
    font-size: 1.125rem; /* 18px */
    font-weight: 500;
    line-height: 1.5555555; /* 28px / 18px */
    margin-bottom: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .toolbar {
    background-color: #323639;
    display: flex;
    justify-content: center;
    padding: 0.5rem 0.75rem; /* 8px 12px */

    & > * + * {
      margin-left: 1rem !important; /* 16px */
    }
  }

  .toolbar-button {
    background-color: transparent;
    border-radius: 999999999rem;
    border: 0;
    color: #fff;
    line-height: 1;
    padding: 0.5rem; /* 8px */

    &:disabled {
      opacity: 0.5;
      pointer-events: none;
    }

    &:hover {
      background-color: #424649;
    }

    &:focus {
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / 15%),
        0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(73 177 170 / 50%);
      outline: none;
    }

    & > :global(svg) {
      width: 1.25rem; /* 20px */
      height: 1.25rem; /* 20px */
    }
  }

  .loading-container {
    animation: show 0s 500ms forwards;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: calc(
      100% - 6.5rem
    ); /* 104px -> (title's height + toolbar's height) */
    visibility: hidden;
  }

  @keyframes show {
    to {
      visibility: visible;
    }
  }

  .loading-spinner {
    animation: spin 1s linear infinite;
    border: 16px solid #ecfaf9;
    border-top-color: #33998f;
    border-radius: 50%;
    width: 5rem; /* 90px */
    height: 5rem; /* 90px */
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .loading-text {
    color: #1d2939;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    margin-top: 4rem; /* 64px */
  }

  /* Override pdf.js */
  .viewer-container {
    background-color: #525659;
    height: calc(
      100% - 6.5rem
    ); /* 104px -> (title's height + toolbar's height) */
    overflow: auto;
    padding: 0.5rem; /* 8px */

    @media screen and (min-width: 768px) {
      padding: 1rem; /* 16px */
    }

    & > :global(*) + :global(*) {
      margin-top: 0.5rem !important; /* 8px */
    }
  }

  /* Override pdf.js */
  .pdfViewer {
    & > :global(*) {
      border: 0 !important;
      margin-bottom: 0 !important;
    }

    & > :global(*) + :global(*) {
      margin-top: 0.5rem !important; /* 8px */

      @media screen and (min-width: 768px) {
        margin-top: 1rem !important; /* 16px */
      }
    }
  }
</style>
