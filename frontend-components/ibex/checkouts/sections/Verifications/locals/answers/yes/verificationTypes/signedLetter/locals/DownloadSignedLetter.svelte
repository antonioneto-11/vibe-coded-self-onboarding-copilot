<script lang="ts">
  import UploadDocumentsIcon from 'Components/Common/icons/UploadDocumentsIcon.svelte';
</script>

<a
  href="https://drive.google.com/uc?export=download&id=1aOY_Uhg56DXNZSq7Hz_TKbnp1lm7StS7"
  class="download-letter-container"
  data-testid="download-signed-letter-link"
>
  <UploadDocumentsIcon uploading={true} />

  <div class="download-letter-download-text">Download letter template</div>
</a>

<style>
  .download-letter-container {
    display: flex;
    padding: 1rem;
    align-items: center;
    gap: 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid #eaecf0;
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .download-letter-download-text {
    color: var(--palettes-neutral-900, #253651);
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5rem;
  }
</style>
