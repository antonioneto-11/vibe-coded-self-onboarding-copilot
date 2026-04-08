<script lang="ts">
  import {onMount} from 'svelte';
  import type {Transaction} from 'Store/InvestorDashboardStore';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {dollarMask} from 'Utility/formatters/mask';

  export let transaction: Transaction;

  $: priceDetails = $investorIncentivePlan[transaction.investorId];

  onMount(() => {
    investorIncentivePlan.load(transaction.investorId, transaction.dealId);
  });
</script>

<div>
  {#if transaction.paymentsEnabled && transaction.investmentMoney}
    <div class="investment" data-testid="detail-badget-invested">
      <span>
        {transaction.investmentMoney}
        {#if transaction.securityType && transaction.pricePerSecurity}
          at
          {#if priceDetails?.saved_investment_amount > 0}
            <s>
              {dollarMask(priceDetails.full_price.amount)}
            </s>
          {/if}
          {transaction.pricePerSecurity} per {transaction.securityType}
        {/if}
      </span>
    </div>
  {:else}
    <div class="investment" data-testid="detail-badget-invited">Invited</div>
  {/if}
</div>

<style>
  .investment {
    background: #f0f0f0;
    color: #454443;
    border-radius: 2px;
    padding: 0.3rem;

    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    width: fit-content;
  }
</style>
