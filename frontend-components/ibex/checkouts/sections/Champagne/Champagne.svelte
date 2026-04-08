<script lang="ts">
  import Blob1 from 'Components/Common/icons/Champagne/Blob1.svelte';
  import Blob2 from 'Components/Common/icons/Champagne/Blob2.svelte';
  import Blob3 from 'Components/Common/icons/Champagne/Blob3.svelte';
  import Bottle from 'Components/ibex/checkouts/sections/Champagne/Bottle.svelte';
  import DmLogoBlock from 'Components/Common/icons/DmLogoBlock.svelte';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';

  export let companyLogo;
  export let companyName: string;
  export let dealTitle: string;
  export let heading: string;
  export let descriptionLine1: string;
  export let descriptionLine2: string;
  export let instruction: string;
  export let summaryUrl: string;
  export let redirectUrl: string;
  export let animated: boolean;

  const loopAnimation: boolean = false;
  let logoFailed = false;
  let renderConfetti = false;

  $: thankYouPageUrl = $deal?.thank_you_page_url;
</script>

<div class="blob blob1"><Blob1 /></div>
<div class="blob blob2"><Blob2 /></div>
<div class="blob blob3"><Blob3 /></div>
<div data-testid="mainContainer">
  <div class="content-container">
    <div class="header-container">
      <img
        src={companyLogo}
        alt="The logo for {companyName}."
        class="company-logo"
        class:hide={logoFailed}
        on:load={() => {
          renderConfetti = true;
        }}
        on:error={() => {
          logoFailed = true;
          renderConfetti = true;
        }}
      />
      <div class:text-center={logoFailed}>
        <div class="company-name" data-testid="companyName">{companyName}</div>
        <div class="deal-title" data-testid="dealTitle">{dealTitle}</div>
      </div>
    </div>
    <h2 class="heading" data-testid="heading">{heading}</h2>
    <div
      class="description"
      style={`margin-bottom: ${animated ? '2.75rem' : '5.375rem'};`}
    >
      <div data-testid="descriptionLine1">{descriptionLine1}</div>
      <div data-testid="descriptionLine2">{descriptionLine2}</div>
    </div>
    {#if animated}
      {#if !thankYouPageUrl}
        <Bottle loop={loopAnimation} render={renderConfetti} />
      {:else}
        <img
          class="thank-you-page-image"
          src={thankYouPageUrl}
          alt="thank-you-page"
          data-testid="thank-you-page-image"
        />
      {/if}
    {/if}
    <div class="instruction" data-testid="instruction">{instruction}</div>
    <slot name="content" />
    {#if $embeddedWebComponent && !redirectUrl}
      <div class="continue-card" data-testid="embedded-redirect">
        <div>
          {#if $deal.white_labeling.primary_logo}
            <img
              src={$deal.white_labeling.primary_logo}
              alt="{$deal.title} logo"
              data-testid="redirect-deal-logo"
            />
          {/if}
          <p>
            You will be redirected to the DealMaker platform where you can
            access your investment information.
          </p>
        </div>
        <div class="grid m-auto">
          <div class="mx-3"><DmLogoBlock /></div>
          <p class="dm-slogan">Making capital raise mainstream</p>
        </div>

        <a
          class="order-summary rounded-continue"
          href={summaryUrl}
          data-testid="orderSummaryDm"
        >
          Continue
        </a>
      </div>
    {:else}
      <a
        class="order-summary"
        href={redirectUrl ? redirectUrl : summaryUrl}
        data-testid="orderSummary"
      >
        Continue
      </a>
    {/if}
  </div>
</div>

<style lang="scss">
  .blob {
    z-index: -1;
    position: absolute;
  }
  .blob1 {
    top: 0;
    left: 0;
  }
  .blob2 {
    bottom: 0;
    left: 0;
  }
  .blob3 {
    top: 0;
    right: 0;
  }

  .header-container {
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
    display: flex;
    margin: 0 0 1.5rem; /* 0 0 24px */
    padding-bottom: 1rem; /* 16px */
  }

  .company-logo {
    margin-right: 0.5rem; /* 8px */
    width: 3.625rem; /* 58px */
    height: 3.625rem; /* 58px */
  }

  .company-name {
    color: var(--dm-text-primary-color, var(--palettes-neutral-950, #101828));
    font-size: 1.875rem; /* 30px */
    line-height: 1.2666667; /* 38px / 30px */
    margin-bottom: 0.25rem; /* 4px */
  }

  .deal-title {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    font-size: 0.875rem; /* 14px */
    line-height: 1.7142857; /* 24px / 14px */
    text-transform: uppercase;
  }

  .content-container {
    box-sizing: border-box;
    margin: 0 auto;
    max-width: 24.375rem; /* 390px */
    padding: 0 1rem 1.5rem; /* 0 16px 24px */
    text-align: center;
  }

  .heading {
    color: var(--dm-text-primary-color, var(--palettes-neutral-950, #101828));
    font-size: 2.25rem; /* 36px */
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.2222222; /* 44px / 36px */
    margin: 0 0 0.75rem; /* 0 0 12px */
  }

  .description {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-775, #475467));
    font-size: 1rem; /* 16px */
    letter-spacing: 0.02em;
    line-height: 1.5; /* 24px / 16px */
    text-transform: uppercase;
  }

  .instruction {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-775, #475467));
    font-size: 1rem; /* 16px */
    line-height: 1.5; /* 24px / 16px */
    margin-bottom: 1.5rem; /* 24px */
  }

  .order-summary {
    background: var(--dm-primary-color, var(--primary));
    border-radius: 4px;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: var(--dm-text-cta-color, var(--palettes-neutral-0, #ffffff));
    display: block;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20px / 14px */
    padding: 0.625rem 1rem; /* 10px 16px */
    text-decoration: none;
    transition: all 0.2s;

    &:hover {
      filter: brightness(1.2);
    }
  }

  :global(main) {
    background-color: transparent; /* Replaces app/assets/stylesheets/bootstrap-theme.scss#L208 */
    position: relative; /* Required for the blobs. */
  }

  .hide {
    display: none;
  }

  .text-center {
    text-align: center;
  }

  .thank-you-page-image {
    margin-bottom: 2rem;
    height: 270px;
    width: 270px;
  }

  .continue-card {
    outline-color: var(--palettes-neutral-75, #e7eaef);
    outline-style: solid;
    outline-width: 1px;
    box-shadow: none;
    padding: 1.5rem;
    color: var(--palettes-neutral-950, #101828);
    background-color: var(--palettes-neutral-0, #fff);
    border-radius: 1rem;
    padding-bottom: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 24px;

    & .dm-slogan {
      color: var(--palettes-neutral-500, #6b7280);
      font-size: 0.875rem;
      line-height: 1.25rem;
    }

    & .rounded-continue {
      border-radius: 9999px;
    }
  }
</style>
