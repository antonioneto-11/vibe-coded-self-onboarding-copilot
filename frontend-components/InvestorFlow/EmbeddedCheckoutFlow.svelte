<script lang="ts">
  import {onMount} from 'svelte';
  import {
    getCheckoutFlowParams,
    apiError,
    viewState,
    EmbeddedFlowState,
  } from 'Store/InvestorFlowStore';
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import InvestorCheckoutWrapper from 'Components/ibex/checkouts/InvestorCheckoutWrapper.svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import {environmentVariables} from 'Store/environment';

  let dealId: number;
  let dealQuicksightUid: string;
  let memberId: number;
  let investorEmail: string;
  let subscriptionAgreementUrl: string;
  let offeringCircularUrl: string;
  let additionalDocuments: AdditionalDocument[];
  let isNonPriced: boolean;
  let isLoading: boolean = true;

  const setParams = async () => {
    isLoading = true;

    try {
      const params = await getCheckoutFlowParams();

      dealId = params.dealId;
      dealQuicksightUid = params.dealQuicksightUid;
      memberId = params.memberId;
      investorEmail = params.investorEmail;
      subscriptionAgreementUrl = params.subscriptionAgreementUrl;
      offeringCircularUrl = params.offeringCircularUrl;
      additionalDocuments = params.additionalDocuments;
      isNonPriced = params.isNonPriced;

      isLoading = false;
    } catch (error) {
      console.error('Error loading checkout flow params:', error);
      apiError.set(error.message || 'Unable to access this investment');
      viewState.set(EmbeddedFlowState.PRODUCT_PAGE);
    }
  };

  onMount(async () => {
    await setParams();
  });
</script>

<div data-testid="embedded-checkout-wrapper">
  {#if isLoading}
    <LoadingSpinner />
  {:else}
    <InvestorCheckoutWrapper
      {dealId}
      {dealQuicksightUid}
      {memberId}
      {investorEmail}
      {subscriptionAgreementUrl}
      {offeringCircularUrl}
      {additionalDocuments}
      {isNonPriced}
      user_pilot_token={$environmentVariables.INVESTOR_USER_PILOT_TOKEN}
    />
  {/if}
</div>
