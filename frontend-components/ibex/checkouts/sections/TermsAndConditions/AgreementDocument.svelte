<script lang="ts">
  import {onMount} from 'svelte';
  import HelloSign from 'hellosign-embedded';
  import {
    deal,
    generateAgreement,
    investor,
    onCloseState,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {alerts} from 'Store/globalStore';
  import {SectionsId, mappedSections} from 'Store/ibex/checkouts/sectionsStore';
  import {signAgreementDocument} from 'Utility/investorCheckout/termsAndConditions';
  import {dispatchSignedEvent} from 'Utility/ibex/checkouts/gtmEvents';
  import {getElementById, getEnvironmentVariable} from 'Utility/document';

  export let dropboxSignClientId: string;
  export let embeddedUrl: string;
  export let closeModal: Function;
  export let isDocumentSigned: boolean;

  const client = new HelloSign({clientId: dropboxSignClientId});

  onMount(() => {
    const skipDomainVerification =
      getEnvironmentVariable('dropbox_sign_skip_domain_verification') &&
      getEnvironmentVariable('dropbox_sign_skip_domain_verification') ===
        'true';

    client.open(embeddedUrl, {
      allowCancel: true,
      container: getElementById('dropbox-sign-embed') || undefined,
      skipDomainVerification: skipDomainVerification,
    });
  });

  client.on(HelloSign.events.SIGN, async data => {
    try {
      const resBody = await signAgreementDocument(
        data.signatureId,
        $deal,
        $investor.id
      );
      isDocumentSigned = true;
      dispatchSignedEvent();

      if (
        resBody.redirectUrl &&
        resBody.redirectUrl !== window.location.pathname
      ) {
        window.location.assign(resBody.redirectUrl);
      } else {
        const section = $mappedSections[SectionsId.STAGE_TERMS_CONDITIONS];
        onCloseState(section);
      }
    } catch (error) {
      alerts.add(
        'danger',
        'Something went wrong signing the agreement document. Try again'
      );
    }
  });

  client.on(HelloSign.events.CLOSE, () => {
    closeModal();
  });

  $: if (!$generateAgreement) {
    client.close();
  }
</script>

<div
  class="dropbox-sign-embed"
  id="dropbox-sign-embed"
  data-testid="dropbox-sign-embed-container"
/>

<style lang="postcss">
  .dropbox-sign-embed {
    height: 80vh;
    width: 100% !important;
  }
</style>
