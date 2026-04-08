<script lang="ts">
  import {onMount} from 'svelte';

  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';

  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';

  import Champagne from 'Components/ibex/checkouts/sections/Champagne/Champagne.svelte';
  import InvestorFeedbackForm from 'Components/ibex/checkouts/sections/Champagne/InvestorFeedbackForm.svelte';
  import ManagedProfileInstructions from 'Components/ibex/checkouts/sections/Champagne/ManagedProfile/Instructions.svelte';
  import {
    embeddedWebComponent,
    webComponentRoot,
  } from 'Store/embedded/embeddedFlowStore';

  import AlpineVenturesLogoPng from '../../../../assets/images/alpine-ventures-logo.png';

  import ReferralWidget from 'Components/ReferralWidget.svelte';
  import {
    investor,
    deal,
    dealFlags,
  } from 'Store/ibex/checkouts/investorCheckoutStore';

  export let companyName = 'Alpine Ventures';
  export let dealTitle = 'Common Share Offering 2022';
  export let companyLogo = AlpineVenturesLogoPng;
  export let summaryUrl = '#';
  export let securityType = 'common shares';
  export let securityQuantity = 1000;
  export let isNonPriced = false;
  export let investmentAmount = 1000;
  export let redirectUrl = '';
  export let showFeedbackForm = false;

  let feedbackSubmitted = false;
  let feedbackSkipped = false;

  $: thankYouPageKind = $checkoutStateStore.thankYouPageKind;
  $: shouldShowFeedbackForm =
    showFeedbackForm &&
    $dealFlags?.investor_feedback_enabled &&
    !feedbackSubmitted &&
    !feedbackSkipped &&
    $investor?.id;

  const formattedInvestmentAmount = investmentAmount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const descriptionLine2 = isNonPriced
    ? `${securityType} in the amount of $${formattedInvestmentAmount}`
    : `${securityQuantity.toLocaleString()} ${securityType}`;

  const getPageProps = () => {
    if (thankYouPageKind === ThankYouPageKind.PULL_PAYMENT_METHOD) {
      return {
        heading: 'Congratulations!',
        descriptionLine1: 'You just purchased',
        animated: true,
        instruction:
          'Please check your email for payment confirmation and next steps.',
      };
    }

    if (thankYouPageKind === ThankYouPageKind.MANAGED_PROFILE) {
      return {
        heading: 'Congratulations!',
        descriptionLine1: 'You are about to purchase',
        animated: false,
        instruction:
          'We have sent an email to your IRA or Brokerage provider and you for the next steps.',
      };
    }

    return {
      heading: 'Congratulations',
      descriptionLine1: 'You are about to purchase',
      animated: false,
      instruction:
        'Please check your email for the next steps to finalize your payment',
    };
  };

  onMount(() => {
    if ($embeddedWebComponent) {
      $webComponentRoot.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else if (window) {
      window.scrollTo(0, 0);
    }
  });
</script>

{#if shouldShowFeedbackForm}
  <InvestorFeedbackForm
    {companyName}
    {dealTitle}
    {companyLogo}
    {descriptionLine2}
    {...getPageProps()}
    on:submitted={() => {
      feedbackSubmitted = true;
    }}
    on:skipped={() => {
      feedbackSkipped = true;
    }}
  />
{:else}
  <Champagne
    {companyName}
    {dealTitle}
    {companyLogo}
    {descriptionLine2}
    {summaryUrl}
    {redirectUrl}
    {...getPageProps()}
  >
    <div slot="content">
      {#if thankYouPageKind === ThankYouPageKind.MANAGED_PROFILE}
        <ManagedProfileInstructions />
      {/if}
      {#if $investor?.user?.id && $deal?.id}
        <ReferralWidget
          userId={$investor.user.id}
          dealId={$deal.id}
          companyName={$deal?.company?.name}
        />
      {/if}
    </div>
  </Champagne>
{/if}
