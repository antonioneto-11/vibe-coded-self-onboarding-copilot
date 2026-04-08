<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {refreshDocuments} from 'Store/deals/agreements/documentsStore';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {navLinksStore} from 'Store/navLinksStore';

  import {patchAgreement} from 'Utility/deals/agreements/patchAgreement';

  export let isSaveButtonEnabled: boolean = false;

  const handleAgreementSubmit = async () => {
    isSaveButtonEnabled = false;

    await patchAgreement($offeringDetailsStore);

    refreshDocuments($offeringDetailsStore.id);

    await navLinksStore.fetchNavLinks();
  };
</script>

<CatalystApp>
  <FloatingFormActions
    class="fixed bottom-6"
    primaryLabel="Save"
    on:primary-action={() => handleAgreementSubmit()}
  />
</CatalystApp>
