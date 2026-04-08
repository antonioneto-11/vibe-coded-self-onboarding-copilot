<script lang="ts">
  import {onMount} from 'svelte';

  import {
    deal,
    fetchDeal,
    fetchInvestor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {whiteLabeling} from 'Store/WhiteLabelStore';

  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import Payment from 'Components/ibex/checkouts/sections/Payment.svelte';
  import CheckoutThankYouPage from 'Components/ibex/responses/CheckoutThankYouPage.svelte';

  export let dealQuicksightUid: string;
  export let memberId: number;
  export let dealId: number;
  export let investorEmail: string;
  export let isNonPriced = false;

  let loading: boolean = true;

  $: userEmail.set(investorEmail);

  $: primaryColor = $whiteLabeling.primary_color;
  $: ({primary_r, primary_g, primary_b} = $whiteLabeling.primary_color_rgb);

  onMount(async () => {
    await fetchDeal(dealQuicksightUid);
    deal.update(deal => {
      return {...deal, id: dealId};
    });
    await fetchInvestor(memberId);
    loading = false;
  });
</script>

<div
  data-testid="legacy-payment-wrapper"
  style="--primary: {primaryColor}; --primary-lighter: rgba({primary_r}, {primary_g}, {primary_b}, 0.1);"
>
  {#if $checkoutStateStore.isComplete}
    <CheckoutThankYouPage {isNonPriced} />
  {:else if loading}
    <LoadingSpinner />
  {:else}
    <Payment />
  {/if}
</div>
