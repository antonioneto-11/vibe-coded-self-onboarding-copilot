<script lang="ts">
  import {onMount} from 'svelte';

  import {fetchSummaryUrl} from 'Store/ibex/checkouts/checkoutStateStore';
  import {investor, deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {whiteLabeling} from 'Store/WhiteLabelStore';

  import ThankYouPage from 'Components/ibex/responses/ThankYouPage.svelte';

  export let isNonPriced = false;
  export let showFeedbackForm = false;

  let summaryUrl: string;

  onMount(async () => {
    summaryUrl = await fetchSummaryUrl($deal.id, $investor.id);
  });
</script>

<ThankYouPage
  {summaryUrl}
  companyName={$deal.company?.name}
  dealTitle={$deal.title}
  companyLogo={$whiteLabeling.custom_favicon ||
    $deal.company?.favicon_image ||
    $deal.company?.logo}
  securityType={$deal.security_type}
  securityQuantity={$investor.number_of_securities}
  {isNonPriced}
  investmentAmount={$investor.investment_amount}
  redirectUrl={$deal.redirect_url}
  {showFeedbackForm}
/>
