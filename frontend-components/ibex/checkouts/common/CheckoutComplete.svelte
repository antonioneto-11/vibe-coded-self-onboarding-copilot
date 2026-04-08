<script lang="ts">
  import {onMount} from 'svelte';

  import {fetchSummaryUrl} from 'Store/ibex/checkouts/checkoutStateStore';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let redirectUrl: string = null;

  let summaryUrl: string;

  onMount(async () => {
    summaryUrl = await fetchSummaryUrl($deal.id, $investor.id);
  });
</script>

<div
  class="checkout-complete-container"
  data-testid="checkout-complete-container"
>
  <p>Congratulations! Your purchase is complete</p>
  <p class="subtext">For more information related to {$deal.company.name}</p>
  <a href={redirectUrl ? redirectUrl : summaryUrl} class="continue-button"
    >Continue here</a
  >
</div>

<style lang="postcss">
  .checkout-complete-container {
    margin-top: 1rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    & p {
      margin: 0;
    }
  }

  .subtext {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.25rem;
  }

  .continue-button {
    background: var(--dm-primary-color, var(--primary));
    border-radius: 4px;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: var(--dm-text-cta-color, #ffffff);
    display: block;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20px / 14px */
    padding: 0.625rem 1rem; /* 10px 16px */
    text-decoration: none;
    transition: all 0.2s;
    text-align: center;
    margin-top: 1rem;

    &:hover {
      filter: brightness(1.2);
    }
  }
</style>
