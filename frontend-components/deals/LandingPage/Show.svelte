<script lang="ts">
  import {PageableType} from 'Types/beefreeConfigStore';

  import {getPage} from 'Utility/pageUtility';

  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import Spinner from 'Components/Common/Spinner.svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import EditorDrawer from 'Components/deals/LandingPage/Show/EditorDrawer.svelte';
  import Notifications from 'Components/Common/Notifications.svelte';
  import QrCode from 'Components/Common/QrCode.svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {onMount} from 'svelte';
  import {getQrCode} from 'Utility/shw/landingPageUtility';

  export let invitationId: number;
  export let pageId: number;
  export let dealId: number;
  export let companyId: number;
  export let canPublish: boolean;
  export let pageUrl: string;

  let htmlContent: string;
  let linkButtonIcon: 'link' | 'check' = 'link';
  let editorDrawerHidden = true;
  let openModal = false;
  let qrCodeUrl: string = null;

  const getPageContent = async (): Promise<void> => {
    const currentPage = await getPage(
      PageableType.INVITATION,
      invitationId,
      pageId,
      'production'
    );

    htmlContent = currentPage.htmlContent;
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(pageUrl);

    linkButtonIcon = 'check';

    setTimeout(() => {
      linkButtonIcon = 'link';
    }, 800);
  };

  const openQrCode = () => {
    openModal = !openModal;
  };

  const getQrCodeUrl = async () => {
    qrCodeUrl = await getQrCode(invitationId);
  };

  onMount(async () => {
    await getQrCodeUrl();
  });
</script>

<CatalystApp>
  <div class="flex justify-end items-end gap-3 mb-3">
    {#if qrCodeUrl}
      <Button
        label="QR code link"
        size="md"
        style="text"
        leadingIcon="qr_code"
        data-testid="qr-code-link-button"
        on:click={() => openQrCode()}
      />
    {/if}
    <Button
      style="text"
      data-testid="copy-link-button"
      data-copy-input="true"
      data-value-target="invitation-link"
      size="md"
      label="Copy link"
      leadingIcon={linkButtonIcon}
      on:click={copyLink}
    />

    <Button
      label="Edit design"
      data-testid="edit-design-button"
      size="md"
      style="filled"
      on:click={() => (editorDrawerHidden = false)}
    />
  </div>

  {#await getPageContent()}
    <Spinner />
  {:then}
    <HtmlPreviewer bind:htmlContent renderMode="preview" />
  {/await}

  <EditorDrawer
    bind:hidden={editorDrawerHidden}
    {invitationId}
    {pageId}
    {canPublish}
    onPublish={getPageContent}
    onRequestToPublish={getPageContent}
    {dealId}
    {companyId}
  />

  <Notifications />

  {#if qrCodeUrl}
    <Modal
      bind:open={openModal}
      title="Landing Page QR Code"
      size="sm"
      data-testid="qr-code-modal"
    >
      <div slot="body" class="m-4">
        <QrCode
          {qrCodeUrl}
          fileName={`QR-code-landing-page-link-${dealId}.png`}
        />
      </div>
    </Modal>
  {/if}
</CatalystApp>
