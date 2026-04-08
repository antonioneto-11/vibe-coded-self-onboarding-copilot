<svelte:options
  customElement={{
    tag: null,
    props: {
      dealId: {reflect: true, type: 'String', attribute: 'deal-id'},
      hosted: {reflect: true, type: 'Boolean', attribute: 'hosted'},
      displayLogo: {reflect: true, type: 'String', attribute: 'display-logo'},
      displayLandingHeader: {
        reflect: true,
        type: 'String',
        attribute: 'display-landing-header',
      },
      hideProductDetails: {
        reflect: true,
        type: 'Boolean',
        attribute: 'hide-product-details',
      },
      inTemplatePage: {
        reflect: true,
        type: 'Boolean',
        attribute: 'in-template-page',
      },
      host: {reflect: true, type: 'String', attribute: 'host'},
      backgroundColor: {
        reflect: true,
        type: 'String',
        attribute: 'background-color',
      },
      brandColor: {
        reflect: true,
        type: 'String',
        attribute: 'brand-color',
      },
      fontFamily: {
        reflect: true,
        type: 'String',
        attribute: 'font-family',
      },
      stickySteppedNavigation: {
        reflect: true,
        type: 'String',
        attribute: 'sticky-stepped-navigation',
      },
      headerText: {
        reflect: true,
        type: 'String',
        attribute: 'header-text',
      },
    },
    shadow: 'none',
  }}
/>

<script lang="ts">
  import {dmCheckoutElement} from 'Store/embedded/embeddedFlowStore';

  import ApplicationLoader from 'Components/WebComponent/ApplicationLoader.svelte';

  export let dealId: string = null;
  export let hosted: boolean = false;

  // Wondering why these are strings instead of booleans? This is intentional. There is an open Svelte bug where Boolean attributes passed to custom elements are always true.
  // I suspect this has been fixed in Svelte 5, but we're not ready to upgrade yet.
  // https://github.com/sveltejs/svelte/issues/10871
  export let displayLogo: string = 'false';
  export let displayLandingHeader: string = 'false';
  export let inTemplatePage: boolean = false;
  export let hideProductDetails: boolean;
  export let host: string = 'https://app.dealmaker.tech';
  export let brandColor: string;
  export let backgroundColor: string;
  export let fontFamily: string;
  export let stickySteppedNavigation: string = 'true';
  export let headerText: string;

  let dmCheckoutInternalElement: HTMLElement;

  $: if (dmCheckoutInternalElement) {
    $dmCheckoutElement = dmCheckoutInternalElement.closest('dm-checkout');
  }
</script>

<svelte:head>
  <script src="https://js.stripe.com/clover/stripe.js"></script>
</svelte:head>

<ApplicationLoader {host}>
  <dm-checkout-internal
    bind:this={dmCheckoutInternalElement}
    deal-id={dealId}
    {hosted}
    display-logo={displayLogo}
    display-landing-header={displayLandingHeader}
    in-template-page={inTemplatePage}
    hide-product-details={hideProductDetails}
    version="v2"
    {backgroundColor}
    {brandColor}
    font-family={fontFamily}
    sticky-stepped-navigation={stickySteppedNavigation}
    header-text={headerText === undefined ? undefined : headerText}
  >
    <!-- Warning: Never move or shift these DVs from here. This must always be an element in this position. -->
    <div slot="mobile_wallet-element" id="mobile_wallet-element" />
    <div slot="bacs-element" id="bacs-element" />
    <div slot="sepa-element" id="sepa-element" />
    <div slot="crypto-element" id="crypto-element" />
  </dm-checkout-internal>
</ApplicationLoader>
