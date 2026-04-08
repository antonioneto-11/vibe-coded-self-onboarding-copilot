<script lang="ts">
  import FileIcon from 'Components/Common/icons/Document.svelte';

  export let downloadLink: string;
  export let fileName: string;
</script>

<div class="file-download-section" data-testid="file-download-section">
  <div class="file-download-container">
    <div class="icon-circle-around">
      <FileIcon />
    </div>
    <div class="file-download-text" data-testid="file-display-name">
      {fileName}
    </div>
    <a
      href={downloadLink}
      download={fileName}
      target="_blank"
      data-testid="file-download-link">Download</a
    >
  </div>
</div>

<style>
  .file-download-section {
    display: flex;
    padding: 1rem 1.5rem;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    align-self: stretch;
    border-radius: 0.25rem;
    border: 1px solid var(--gray-200, #eaecf0);
    background: var(--primary-25, #fafcfc);
  }

  .file-download-container {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 0.75rem;
    align-self: stretch;
  }

  .icon-circle-around {
    margin-left: 0;
    display: flex;
    width: 2rem;
    height: 2rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    border: 4px solid var(--primary-50, #eaf5f4);
    background: var(--primary-100, #eaf5f4);
  }

  .file-download-text {
    margin-right: auto;
    margin-top: 0.3125rem;
    color: var(--gray-900, #101828);
    font-size: 1rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.5rem;
  }

  a {
    padding: 0.3125rem 1rem;
    align-items: center;
    gap: 0.5rem;
    border-radius: 0.25rem;
    border: 1px solid var(--gray-gray-5, #d9d9d9);
    background: var(--gray-gray-1, #fff);
    color: var(--gray-gray-9, #262626);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.375rem;
  }
</style>
