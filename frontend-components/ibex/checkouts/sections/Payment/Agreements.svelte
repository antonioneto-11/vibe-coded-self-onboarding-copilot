<script lang="ts">
  import type {ComponentProps} from 'svelte';
  import PdfPreview from 'Components/PdfPreview/PdfPreview.svelte';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {linksStore} from 'Store/ibex/checkouts/linksStore';
  import {
    deal,
    investor,
    triggerPreviewAgreementEvent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  type PdfPreviewProps = ComponentProps<PdfPreview>;

  export let buttonText = 'Pay & Submit';

  let isPdfPreviewOpen = false;
  let pdfPreviewProps: PdfPreviewProps = {
    loadingText: '',
    src: '',
    title: '',
  };

  const openPdfPreview = () => {
    isPdfPreviewOpen = true;
    pdfPreviewProps = {
      loadingText: 'Generating agreement...',
      src: $embeddedWebComponent
        ? `deals/${$deal.id}/investors/${$investor.id}/preview_agreement`
        : $linksStore.subscriptionAgreement,
      title: 'Subscription Agreement',
      apiLoad: $embeddedWebComponent,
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
</script>

{#if isPdfPreviewOpen}
  <PdfPreview
    {...pdfPreviewProps}
    on:close={closePdfPreview}
    on:error={closePdfPreview}
  />
{/if}

<div class="agreement-container" data-testid="agreement-container">
  By clicking {buttonText},
  <strong>
    <u>
      <em>you are agreeing to all Investor Acknowledgements</em>
    </u>
  </strong>
  and agree to be bound by the terms of the
  <span
    class="agreement-link"
    use:accessibilityClick={openPdfPreview}
    data-testid="subscription-agreement-button"
  >
    Subscription Agreement
  </span>
</div>

<style lang="postcss">
  .agreement-container {
    color: var(--palettes-neutral-950, #101828);
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20px / 14px */
    margin-bottom: 1rem; /* 16px */
    margin-top: 2rem; /* 32px */
    text-align: center;
  }

  .agreement-link {
    color: var(--dm-primary-color, var(--primary));
    cursor: pointer;
    font-weight: 700;

    &:hover {
      filter: contrast(70%) brightness(125%);
      text-decoration: underline;
    }
  }

  .free-shares-agreement-container {
    color: var(--Gray-500, #667085);
    font-family: Inter;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
    align-self: stretch;
    text-align: left;
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .free-shares-agreement-link {
    color: var(--primary);
    font-family: Inter;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.25rem;
    text-decoration-line: underline;
    text-decoration-style: solid;
    text-decoration-skip-ink: none;
    text-decoration-thickness: auto;
    text-underline-offset: auto;
    text-underline-position: from-font;
    cursor: pointer;
  }
</style>
