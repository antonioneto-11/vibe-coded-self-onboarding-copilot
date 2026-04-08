<script lang="ts">
  import {
    deal,
    displayLogo,
    dealId,
    Step,
    currentStep,
    dealExperiments,
  } from 'Store/InvestorFlowStore';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {embedOptions} from 'Store/EmbedOptionsStore';
  import ProductPageForm from 'Components/InvestorFlow/v2/Components/LeftContainer/ProductPageForm.svelte';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import ProductPageDetails from './Components/ProductPageDetails/ProductPageDetails.svelte';
  import {onMount} from 'svelte';

  export let headerText: string;

  onMount(() => {
    document.dispatchEvent(
      new CustomEvent('GTM-EVENT:traffic', {
        bubbles: true,
        detail: {
          dealUuid: $dealId,
        },
      })
    );
  });

  $: productPageLayout = $currentStep === Step.PERSONAL_INFO;

  $: updatedAmountSelectionLayout =
    $dealExperiments.displayAmountSelectionUpdates &&
    $currentStep === Step.INVESTMENT_AMOUNT;
</script>

<div
  class:product-page-container={!$embeddedWebComponent}
  class:product-page-container-updated-amount-selection={updatedAmountSelectionLayout &&
    !$embeddedWebComponent}
  data-testid="product-page-v2"
>
  {#if $displayLogo}
    <div class="header">
      {#if $whiteLabeling.primary_logo}
        <img
          src={$whiteLabeling.primary_logo}
          alt="{$deal.company.name} Logo"
        />
      {/if}
    </div>
  {/if}
  {#if $deal.setting.landing_header}
    {#if !$embeddedWebComponent || ($embeddedWebComponent && $embedOptions.displayLandingHeader)}
      <div class="invitation-title">
        <h3>
          {$deal.setting.landing_header}
        </h3>
      </div>
    {/if}
  {/if}
  <div
    class="body"
    class:hideProductDetails={$embedOptions.hideProductDetails}
    class:embedded={$embeddedWebComponent}
    data-testid="product-page-body"
  >
    {#if !updatedAmountSelectionLayout}
      <div class="container-right">
        <ProductPageDetails />
      </div>
    {/if}
    <div
      class="container-left"
      class:container-left-updated-amount-selection={updatedAmountSelectionLayout}
    >
      <div
        class:main-content={productPageLayout}
        data-testid="main-content"
        class:w-100={updatedAmountSelectionLayout}
        class:main-content-updated-amount-selection={updatedAmountSelectionLayout &&
          !$embeddedWebComponent}
      >
        <div
          class="question-group"
          class:question-group-bigger-fields={productPageLayout}
          class:p-0={updatedAmountSelectionLayout}
        >
          <ProductPageForm {headerText} />
        </div>
      </div>
    </div>
  </div>
</div>

<style lang="postcss">
  .product-page-container {
    display: flex;
    flex-direction: column;
    margin-top: 1rem;
    margin-bottom: 2rem;
    background-color: var(
      --dm-bg-primary-color,
      var(--palettes-neutral-0, #ffffff)
    );
    width: unset;

    @media screen and (min-width: 768px) {
      margin-left: auto;
      margin-right: auto;
    }

    @media screen and (min-width: 992px) {
      max-width: 60rem;
    }
  }

  .invitation-title {
    margin: 0 1.75rem;
    padding: 0.75rem 0;
  }

  .header {
    display: flex;
    flex-direction: column;
    justify-content: left;
    margin: 0 1.75rem;
    padding-top: 1rem;
    padding-bottom: 1rem;

    & img {
      max-height: 2.5rem;
      align-self: start;
    }
  }

  .body {
    display: flex;
    border: 1px solid var(--palettes-neutral-75, #eaecf0);
    min-height: 28.3rem;
    height: auto;
    border-radius: 0.25rem;
    flex-direction: column;
    align-items: center;

    @media screen and (min-width: 768px) {
      flex-direction: row-reverse;
      justify-content: left;
      align-items: initial;
    }
  }

  .body.embedded {
    @media screen and (min-width: 768px) {
      justify-content: center;
    }
  }

  .container-left {
    display: flex;
    flex-direction: column;
    justify-content: left;
    width: 100%;
    background-color: var(
      --dm-bg-primary-color,
      var(--palettes-neutral-0, #fcfcfd)
    );
    border-top: 1px solid var(--palettes-neutral-75, #eaecf0);
    border-right: none;
    align-items: center;

    @media screen and (min-width: 768px) {
      border-top: none;
      border-right: 1px solid var(--palettes-neutral-75, #eaecf0);
      width: 25rem;
      align-items: left;
    }
  }

  .container-right {
    display: flex;
    flex-direction: column;
    justify-content: left;
    width: 100%;
    padding: 0.75rem 1.75rem;

    @media only screen and (min-width: 768px) {
      padding-top: 1rem;
      padding-bottom: 1rem;
    }

    @media only screen and (min-width: 992px) {
      padding-left: 2rem;
      padding-right: 2rem;
      width: 35rem;
    }
  }

  .main-content {
    width: 100%;

    @media only screen and (min-width: 575px) {
      width: unset;
    }

    @media only screen and (min-width: 768px) {
      width: 25rem;
    }
  }

  .question-group {
    padding: 0.75rem 1.75rem;
    border-radius: 0.25rem;

    &.question-group-bigger-fields {
      padding: 2.5rem 1rem;

      @media only screen and (min-width: 575px) {
        padding: 2.5rem;
      }
    }

    @media only screen and (min-width: 768px) {
      padding-top: 1rem;
      padding-bottom: 1rem;
    }
  }

  .hideProductDetails {
    border: none;

    @media screen and (min-width: 768px) {
      justify-content: center;
    }

    & .container-right {
      display: none;
    }

    & .container-left {
      width: 100%;
      border: none;
      background-color: var(--dm-bg-primary-color, var(--palettes-neutral-0));
    }
  }

  .product-page-container-updated-amount-selection {
    @media only screen and (min-width: 768px) {
      width: 50rem;
    }

    @media only screen and (min-width: 992px) {
      width: 60rem;
    }
  }

  .container-left-updated-amount-selection {
    @media only screen and (min-width: 768px) {
      width: 50rem;
    }

    @media screen and (min-width: 992px) {
      width: 60rem;
    }
  }

  .main-content-updated-amount-selection {
    @media only screen and (min-width: 575px) {
      width: 100%;
    }

    @media only screen and (min-width: 768px) {
      width: 50rem;
    }

    @media only screen and (min-width: 992px) {
      width: 60rem;
    }
  }
</style>
