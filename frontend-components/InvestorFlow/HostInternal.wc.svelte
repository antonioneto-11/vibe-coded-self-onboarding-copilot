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
  }}
/>

<script lang="ts">
  import InvestorFlow from 'Components/InvestorFlowV2.svelte';
  import EmbeddedBase from 'Components/WebComponent/EmbeddedBase.svelte';
  import {hostUrl} from 'Store/embedded/embeddedFlowStore';
  import {embedOptions} from 'Store/EmbedOptionsStore';
  import type {Background} from 'Catalyst/utility/theme';
  import {stickySteppedNavigation as stickySteppedNavigationStore} from 'Store/embedded/embeddedFlowStore';

  export let dealId: string;
  export let hosted: boolean;

  // Wondering why these are strings instead of booleans? This is intentional. There is an open Svelte bug where Boolean attributes passed to custom elements are always true.
  // I suspect this has been fixed in Svelte 5, but we're not ready to upgrade yet.
  // https://github.com/sveltejs/svelte/issues/10871
  export let displayLogo: string;
  export let displayLandingHeader: string;
  export let inTemplatePage: boolean;
  export let hideProductDetails: boolean = false;
  export let backgroundColor: Background;
  export let brandColor: string;
  export let fontFamily: string;
  export let stickySteppedNavigation: string;
  export let headerText: string;

  const invitationUid: string = null;
  const dealMakerUrl: URL = new URL($hostUrl);
  const apiUrl: URL = new URL('/api', $hostUrl);

  $embedOptions = {
    hideProductDetails,
    displayLandingHeader: displayLandingHeader === 'true' ? true : false,
  };

  $stickySteppedNavigationStore = stickySteppedNavigation === 'true';
</script>

<EmbeddedBase>
  <div slot="component">
    <InvestorFlow
      displayLogo={displayLogo === 'true' ? true : false}
      {invitationUid}
      {dealMakerUrl}
      {apiUrl}
      {dealId}
      {hosted}
      {inTemplatePage}
      {backgroundColor}
      {brandColor}
      {fontFamily}
      {headerText}
    />
  </div>
</EmbeddedBase>

<style>
  /* These styles are used for compatibility with the HelloSign iframe in embedded mode */
  :global(.x-hellosign-embedded__iframe) {
    min-height: 400px;
    background-color: #f7f8f9;
    height: 100%;
    border: none;
    min-width: 100%;
    width: 100%;
  }
</style>
