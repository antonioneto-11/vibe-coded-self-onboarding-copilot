<script lang="ts">
  import AdditionalDocuments from 'Components/ibex/checkouts/modals/AdditionalDocuments.svelte';
  import PdfPreview from 'Components/PdfPreview/PdfPreview.svelte';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {alerts} from 'Store/globalStore';
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    deal,
    investor,
    triggerPreviewAgreementEvent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {type ComponentProps} from 'svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {apiGetAdditionalDocumentAttachmentUrl} from 'Utility/investorFlow/investorFlowAPI';

  type PdfPreviewProps = ComponentProps<PdfPreview>;

  export let subscriptionAgreementUrl: string;
  export let offeringCircularUrl: string;
  export let additionalDocuments: AdditionalDocument[] = [];

  let showAdditionalDocuments: boolean = false;
  let isPdfPreviewOpen = false;
  let pdfPreviewProps: PdfPreviewProps = {
    loadingText: '',
    src: '',
    title: '',
  };
  const openDocumentsModal = (): void => {
    showAdditionalDocuments = true;
  };

  const openPdfPreview = (props: PdfPreviewProps) => {
    isPdfPreviewOpen = true;
    pdfPreviewProps = {
      apiLoad: $embeddedWebComponent,
      ...props,
    };

    triggerPreviewAgreementEvent();
  };

  const closePdfPreview = () => {
    isPdfPreviewOpen = false;
    pdfPreviewProps = {
      loadingText: '',
      src: '',
      title: '',
    };
  };

  const extractDocumentId = (url: string): number | null => {
    if (!url) return null;

    try {
      const id = Number(
        url
          .replace(/\/+(?=[?#]|$)|[?#].*$/g, '')
          .split('/')
          .pop()
      );
      return Number.isNaN(id) ? null : id;
    } catch (error) {
      return null;
    }
  };

  $: offeringCircularDocumentId = extractDocumentId(offeringCircularUrl);

  const getOfferingCircularUrl = async () => {
    try {
      if (offeringCircularDocumentId === null) {
        throw new Error(
          `Failed to extract document ID from offering circular URL: ${offeringCircularUrl}. This may be a legacy document without first_name_additional_documents set.`
        );
      }

      const response = await apiGetAdditionalDocumentAttachmentUrl(
        $investor.id,
        offeringCircularDocumentId
      );

      if (!response) {
        throw new Error(
          `Empty response from API for document ID: ${offeringCircularDocumentId}`
        );
      }

      window.open(response, '_blank');
    } catch (error) {
      console.error('DocumentsLinks: Offering circular failed', {
        error: error.message,
        originalUrl: offeringCircularUrl,
        investorId: $investor?.id,
        dealId: $deal?.id,
        isEmbedded: $embeddedWebComponent,
      });

      alerts.add('danger', 'Document failed to load. Please try again.');
    }
  };

  const links = [];
  if (subscriptionAgreementUrl) {
    links.push({
      text: 'Download Contract',
      onClick: () =>
        openPdfPreview({
          loadingText: 'Generating agreement...',
          src:
            $embeddedWebComponent && $investor
              ? `deals/${$deal.id}/investors/${$investor.id}/preview_agreement`
              : subscriptionAgreementUrl,
          title: 'Download Contract',
        }),
    });
  }

  if (offeringCircularUrl) {
    links.push({
      text: 'Download Offering Circular',
      href: $embeddedWebComponent && $investor ? null : offeringCircularUrl,
      onClick:
        $embeddedWebComponent &&
        $investor &&
        offeringCircularDocumentId !== null
          ? getOfferingCircularUrl
          : null,
    });
  }

  if (additionalDocuments.length > 0) {
    links.push({
      text: 'Additional documents',
      onClick: () => openDocumentsModal(),
    });
  }
</script>

{#if isPdfPreviewOpen}
  <PdfPreview
    {...pdfPreviewProps}
    on:close={closePdfPreview}
    on:error={closePdfPreview}
  />
{/if}

<div class="link-documents p-5" data-testid="documents-links">
  {#each links as link, index (link.text)}
    {#if link.href}
      <a href={link.href} target="_blank">{link.text}</a>
    {/if}

    {#if link.onClick}
      <span class="agreement-link" use:accessibilityClick={link.onClick}>
        {link.text}
      </span>
    {/if}

    {#if index < links.length - 1}
      <span> • </span>
    {/if}
  {/each}
</div>

<AdditionalDocuments
  bind:isOpen={showAdditionalDocuments}
  documents={additionalDocuments}
  investorId={$investor?.id}
/>

<style lang="postcss">
  .link-documents {
    font-weight: 400;
    font-size: 0.75rem;
    text-align: center;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));

    & a {
      color: var(--dm-primary-color, var(--primary));

      &:hover {
        filter: contrast(70%) brightness(125%);
        text-decoration: underline;
      }
    }
  }

  .agreement-link {
    color: var(--dm-primary-color, var(--primary));
    cursor: pointer;
    text-decoration: none;

    &:hover {
      filter: contrast(70%) brightness(125%);
      text-decoration: underline;
    }
  }
</style>
