<script lang="ts">
  import UploadSignedLetterDocuments from '../locals/UploadSignedLetterDocuments.svelte';
  import DownloadSignedLetter from '../locals/DownloadSignedLetter.svelte';
  import NewDocumentsRequestedNotice from '../../locals/NewDocumentsRequestedNotice.svelte';

  export let onSubmit: () => void = () => {};
</script>

<div
  class="signed-letter-upload-instructions"
  data-testid="signed-letter-verification-opened"
>
  <NewDocumentsRequestedNotice />
  <div class="signed-letter-upload-instruction">
    Upload a letter signed by an accountant/lawyer/broker- dealer/investment
    advisor
  </div>
  using the template letter given below.
</div>
<DownloadSignedLetter />
<UploadSignedLetterDocuments bind:onSubmit />

<style lang="scss">
  .signed-letter-upload-instructions {
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .signed-letter-upload-instruction {
    color: var(--palettes-slate-blue-525, #60728e);
    display: inline;
  }
</style>
