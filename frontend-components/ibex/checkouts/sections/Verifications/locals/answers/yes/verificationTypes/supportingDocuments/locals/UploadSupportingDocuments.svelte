<script lang="ts">
  import {setContext} from 'svelte';
  import {documentUploadInProgress} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {updateVerificationStagesData} from 'Store/ibex/checkouts/sections/verificationsStore';
  import {VerificationMethod} from 'Types/deals/investors/verification506cRequests';
  import UploadDocuments from 'Components/ibex/checkouts/sections/Verifications/locals/answers/yes/verificationTypes/supportingDocuments/locals/UploadDocuments.svelte';

  export let onSubmit: () => void = () => {};

  const handleDocumentUpload = async (): Promise<void> => {
    try {
      documentUploadInProgress.set(true);
      await updateVerificationStagesData(
        VerificationMethod.SUPPORTING_DOCUMENTS
      );
    } finally {
      documentUploadInProgress.set(false);
      onSubmit();
    }
  };

  setContext<{onSubmit: () => void}>('onSubmit', {
    onSubmit: handleDocumentUpload,
  });
</script>

<UploadDocuments />
