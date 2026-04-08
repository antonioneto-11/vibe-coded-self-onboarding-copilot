<script lang="ts">
  import {onMount} from 'svelte';
  import isMobile from 'is-mobile';
  import {
    setInitialProps,
    fetchDeal,
    fetchSiteKey,
    apiError,
    accessLink,
    resetForms,
    recaptchaToken,
    EmbeddedFlowState,
    viewState,
    storedInvestorId,
    deal,
    dealExperiments,
  } from 'Store/InvestorFlowStore';
  import {
    isEmbedded,
    embeddedWebComponent,
  } from 'Store/embedded/embeddedFlowStore';
  import {transitionToApplication} from 'Utility/investorFlow/transitionFunction';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import MultiStepProductPage from 'Components/InvestorFlow/v2/ProductPage.svelte';
  import authManager from 'Utility/authManager';
  import {embedOptions} from 'Store/EmbedOptionsStore';
  import type {CssColor, Background} from 'Catalyst/utility/theme';
  import {newStyleConfig, ThemeContext} from 'Catalyst/components/ThemeContext';
  import {startExperiment} from 'Utility/investorFlow/investorFlowAPI';
  import PoweredByFooter from 'Components/PoweredByFooter.svelte';

  export let apiUrl: URL;
  export let dealMakerUrl: URL;
  export let dealId: string;
  export let invitationUid: string;
  export let displayLogo: boolean;
  export let hosted: boolean;
  export let inTemplatePage: boolean;
  export let backgroundColor: Background;
  export let brandColor: string;
  export let fontFamily: string;
  export let headerText: string;

  const searchParams = new URLSearchParams(window.location.search);
  const isReturningInvestor: boolean = searchParams.has('returning_investor');

  let currentView;
  let bgImage = '';
  let flowContainer: HTMLElement;

  // fix for multiple embedded checkouts rendered under different "tabs"
  viewState.set(null);

  onMount(async () => {
    isEmbedded.set(true);

    setInitialProps({
      dealMakerUrl,
      apiUrl,
      dealId,
      hosted,
      displayLogo,
      invitationUid,
    });

    await fetchDeal();
    await Promise.all([fetchSiteKey(), startExperiment()]);

    if ($accessLink) {
      transitionToApplication();
      return;
    }

    const isAccessTokenActive = authManager.isAccessTokenActive();
    if (isAccessTokenActive && $storedInvestorId) {
      viewState.set(EmbeddedFlowState.EMBEDDED_CHECKOUT_FLOW);
      return;
    }

    if (isReturningInvestor && !$recaptchaToken) {
      viewState.set(EmbeddedFlowState.RECAPTCHA);
      return;
    }

    // We should *always* clear the stored investor id if they are coming back to
    // the product page to avoid using stale data for an inactive access token
    storedInvestorId.clearStorage();
    viewState.set(EmbeddedFlowState.PRODUCT_PAGE);
  });

  window.onmessage = function (e: MessageEvent) {
    if (e.data === 'expired-session') {
      resetForms();
    }
  };

  $: {
    switch ($viewState) {
      case EmbeddedFlowState.LOADING_SPINNER:
      case EmbeddedFlowState.POSTING_INVESTOR:
        import('Components/ui/LoadingSpinner.svelte').then(module => {
          currentView = module.default;
        });

        break;
      case EmbeddedFlowState.RECAPTCHA:
        import('Components/InvestorFlow/RecaptchaPage.svelte').then(module => {
          currentView = module.default;
        });
        break;
      case EmbeddedFlowState.PRODUCT_PAGE:
        currentView = MultiStepProductPage;
        break;
      case EmbeddedFlowState.ACCESS_LINK:
        // This block did not exist on investorFlow.svelte
        if (!$embeddedWebComponent) {
          window.location.assign($accessLink);
          break;
        }
        if (!hosted) {
          window.location.assign(window.location.href);
          break;
        }
        window.location.assign($accessLink);
        break;
      case EmbeddedFlowState.AUTHENTICATION:
        import('Components/InvestorFlow/AuthenticationFlow.svelte').then(
          module => {
            currentView = module.default;
          }
        );
        break;
      case EmbeddedFlowState.QUESTION_FLOW:
        import('Components/InvestorFlow/QuestionFlow.svelte').then(module => {
          currentView = module.default;
        });
        break;
      case EmbeddedFlowState.EMBEDDED_CHECKOUT_FLOW:
      case EmbeddedFlowState.EMBED_COMPONENT:
        import('Components/InvestorFlow/EmbeddedCheckoutFlow.svelte').then(
          module => {
            currentView = module.default;
          }
        );
        break;
    }

    if (!inTemplatePage && $whiteLabeling && $whiteLabeling.background_image) {
      bgImage = `url(${$whiteLabeling.background_image})`;
    }
  }
  $: providedBrandColor = (brandColor ||
    $whiteLabeling?.primary_color) as CssColor;
  $: shouldGenerateTheme =
    $deal?.feature_flags?.generative_themed_checkout && providedBrandColor;
  $: brandColors = shouldGenerateTheme
    ? [
        {
          key: 'brand-color',
          value: providedBrandColor,
        },
      ]
    : [];
  $: computedBackgroundColor = backgroundColor || 'light';

  $: catalystConfig = isMobile() ? newStyleConfig : undefined;

  $: showPoweredByDealmaker =
    $deal?.feature_flags?.investor_conversion_powered_footer &&
    $dealExperiments?.displayPoweredFooter;
</script>

<ThemeContext
  {brandColors}
  backgroundColor={computedBackgroundColor}
  brandFontFamily={fontFamily}
  {catalystConfig}
>
  <div
    class="investor-flow-container"
    class:hide-product-details={$embedOptions.hideProductDetails}
    class:template-embedded={inTemplatePage}
    class:background-color={!bgImage}
    style="background-image: {bgImage};"
    data-testid="investor-flow-container"
    bind:this={flowContainer}
  >
    {#if $apiError}
      <div class="error">{$apiError}</div>
    {/if}
    <svelte:component this={currentView} {headerText} />
    {#if showPoweredByDealmaker}
      <PoweredByFooter />
    {/if}
  </div>
</ThemeContext>

<style lang="postcss">
  .error {
    background-color: var(--palettes-error-500, #ff5b5b);
    color: var(--palettes-neutral-0, white);
    border-radius: 0.1rem;
    text-align: center;
  }

  .investor-flow-container {
    color: var(--dm-text-primary-color, var(--palettes-neutral-1000, #000000));
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--dm-bg-primary-color, #ffffff00);
    background-size: auto 50%;
    background-repeat: no-repeat;
    background-position: 0px 0px;
    background-size: 100% 100%;

    &.background-color {
      background-color: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-0, #ffffff)
      );
    }

    & :global(.title-default-color) {
      color: var(--palettes-neutral-1000, black);
    }
    & :global(.title-wl-color) {
      color: var(--palettes-neutral-0, white);
    }

    & :global(.section-heading) {
      text-transform: capitalize;
      font-size: 0.88rem;
      line-height: 1.38rem;
      font-weight: 500;
    }
    & :global(.section-subtitle) {
      text-transform: none;
      font-size: 0.75rem;
      color: var(--palettes-neutral-250, #8c8c8c);
      line-height: 1.25rem;
      size: 0.75rem;
    }

    &.template-embedded {
      text-align: left;

      /* custom landing page fixes */
      & :global(input),
      & :global(button) {
        font-family: inherit;
      }

      & :global(h3) {
        font-size: 1.75rem;
      }
      & :global(h1),
      & :global(h2),
      & :global(h3),
      & :global(h4),
      & :global(h5),
      & :global(h6) {
        font-weight: 500;
        margin-top: 0;
        margin-bottom: 0.5rem;
        line-height: 1.2;
      }
      & :global(::placeholder) {
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-275, #b6b2af)
        ) !important;
      }
    }
  }

  .hide-product-details :global(h3) {
    text-align: center;
  }

  @media only screen and (min-width: 62.5rem) {
    .investor-flow-container {
      background-size: 100% 100%;
    }
  }
</style>
