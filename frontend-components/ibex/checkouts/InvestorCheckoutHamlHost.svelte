<script lang="ts">
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import InvestorCheckoutWrapper from 'Components/ibex/checkouts/InvestorCheckoutWrapper.svelte';
  import {stickySteppedNavigation as stickySteppedNavigationStore} from 'Store/embedded/embeddedFlowStore';
  import {onMount} from 'svelte';
  import {
    dealId as dealIdStore,
    isCheckoutRoute,
    storedInvestorId,
  } from 'Store/InvestorFlowStore';
  export let additionalDocuments: AdditionalDocument[];
  export let dealId: number;
  export let dealQuicksightUid: string;
  export let investorEmail: string;
  export let memberId: number;
  export let offeringCircularUrl: string;
  export let subscriptionAgreementUrl: string;
  export let isNonPriced = false;
  export let currentUserId: number = null;
  export let user_pilot_token: string = null;

  // double sticky nav on OCI
  stickySteppedNavigationStore.set(false);

  onMount(async () => {
    dealIdStore.set(dealQuicksightUid);
    isCheckoutRoute.set(true);
    storedInvestorId.set(memberId);
  });
</script>

<InvestorCheckoutWrapper
  {additionalDocuments}
  {dealId}
  {dealQuicksightUid}
  {investorEmail}
  {memberId}
  {offeringCircularUrl}
  {subscriptionAgreementUrl}
  {isNonPriced}
  {currentUserId}
  {user_pilot_token}
/>
