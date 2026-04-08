<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';

  export let qrCodeUrl: string;
  export let fileName: string = 'qr-code.svg';

  const downloadQrCode = (): void => {
    if (qrCodeUrl) {
      const a = document.createElement('a');
      a.href = qrCodeUrl;
      a.download = fileName;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };
</script>

{#if qrCodeUrl}
  <section>
    <div
      class="qr-code-container flex justify-center items-center"
      data-testid="qr-code-container"
    >
      <img src={qrCodeUrl} alt="QR code" />
    </div>
  </section>
  <div class="flex justify-center mt-4">
    <Button
      label="Download QR code"
      leadingIcon="download"
      on:click={downloadQrCode}
      data-testid="download-qr-code-button"
    />
  </div>
{/if}
