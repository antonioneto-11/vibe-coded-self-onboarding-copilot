<script lang="ts">
  import {onMount} from 'svelte';
  import {getElementById} from 'Utility/document';
  import HelloSign from 'hellosign-embedded';

  type Investor = {
    id: number;
  };

  export let dropboxSignClientId: string;
  export let embeddedUrl: string;
  export let investor: Investor;
  export let dealId: number;
  export let skipDomainVerification: string;

  const client = new HelloSign({clientId: dropboxSignClientId});

  onMount(() => {
    client.open(embeddedUrl, {
      allowCancel: true,
      container: getElementById('dropbox-sign-embed') || undefined,
      skipDomainVerification: Boolean(skipDomainVerification),
    });
  });
  client.on(HelloSign.events.CANCEL, () => {
    if (!window.top) {
      return null;
    }
    window.top.postMessage(`iframe-${investor.id}-cancel`, '*');
  });

  client.on(HelloSign.events.ERROR, () => {
    if (!window.top) {
      return null;
    }
    window.top.postMessage(`iframe-${investor.id}-error`, '*');
  });

  client.on(HelloSign.events.SIGN, async data => {
    const url = `/deals/${dealId}/investors/${investor.id}/countersignature/ajax_signed?signature_id=${data.signatureId}`;

    const response = await fetch(url);

    if (!window.top) {
      return null;
    }

    if (response.status === 200) {
      window.top.postMessage(`iframe-${investor.id}-signed`, '*');
    } else {
      window.top.postMessage(`iframe-${investor.id}-error`, '*');
    }
  });

  client.on(HelloSign.events.READY, () => {
    if (!window.top) {
      return null;
    }

    window.top.postMessage(`iframe-${investor.id}-ready`, '*');
    console.log('Ready message sent');
  });
</script>

<div
  class="d-flex flex-column my-3 justify-content-center hellosign-embed"
  id="dropbox-sign-embed"
/>
