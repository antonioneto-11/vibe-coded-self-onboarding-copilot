<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import DocumentUploadInfo from '../locals/DocumentUploadInfo.svelte';
  import UploadSupportingDocuments from '../locals/UploadSupportingDocuments.svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import RevocableTrust from '../locals/RevocableTrust.svelte';
  import Corporation from '../locals/Corporation.svelte';
  import NewDocumentsRequestedNotice from '../../locals/NewDocumentsRequestedNotice.svelte';

  $: isTrust = $entity.type === EntityTypes.TRUST;
  $: isCorporation = $entity.type === EntityTypes.CORPORATION;

  export let onSubmit: () => void = () => {};
</script>

{#if isTrust}
  <RevocableTrust />
{:else if isCorporation}
  <Corporation />
{:else}
  <div
    class="document-upload-instructions"
    data-testid="supporting-documents-verification-opened"
  >
    <NewDocumentsRequestedNotice />

    <div class="document-upload-instructions-header">
      Here is a list of accepted documents
      <Icon
        class="mt-[0.125rem] ml-[0.1rem]"
        density="default"
        name="info"
        size="16dp"
      />
    </div>
    <Tooltip class="bg-transparent shadow-none" placement="top">
      <DocumentUploadInfo />
    </Tooltip>
    <div class="document-upload-instructions-prove">
      to prove your net worth over USD 1M. Please upload anyone document from
      the list.
    </div>
  </div>
{/if}
<UploadSupportingDocuments bind:onSubmit />

<style lang="scss">
  .document-upload-instructions {
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .document-upload-instructions-header {
    display: inline-flex;
    color: var(--palettes-brand-color-400, #29a197);
  }

  .document-upload-instructions-prove {
    display: inline;
    color: var(--palettes-neutral-900, #60728e);
  }
</style>
