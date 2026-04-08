<script lang="ts">
  import {onMount} from 'svelte';
  import type {CompanyDocument, Purchase} from 'Store/engageStore';
  import PurchaseRowFooter from 'Components/Engage/Purchases/PurchaseRowFooter.svelte';
  import Label from 'Components/IncentivePlan/Label.svelte';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {dollarMask} from 'Utility/formatters/mask';
  export let purchase: Purchase;

  const dealId: number = purchase.deal.id ?? null;
  const dealName: string = purchase.deal.title ?? '';
  const investorName: string = purchase.name ?? '';
  const numberOfSecurities: number = purchase.securities ?? 0;
  const securityType: string = purchase.securityType ?? '';
  const pricePerSecurity: number = purchase.price ?? 0;
  const currency: string = purchase.currency ?? '';
  const currencySymbol: string = purchase.currencySymbol ?? '$';
  const investmentCreation: string = purchase.created ?? '';
  const investmentStatus: string = purchase.state ?? '';
  const totalAmount = new Intl.NumberFormat().format(
    Math.ceil(pricePerSecurity * numberOfSecurities * 100) / 100
  );
  const event = new Date(investmentCreation);
  const documents: CompanyDocument[] = purchase.documents ?? [];
  const volumeBonusDocumentUrl: string = purchase.volume_bonus_document ?? '';

  // Footer buttons
  const subscriptionAgreementUrl: string = `/deals/${dealId}/investors/${purchase.id}/agreement`;
  const summaryUrl: string = purchase.summaryUrl ?? '';

  type TextStatus = {
    label: string;
    value: string;
  };
  let textStatus: TextStatus;

  switch (investmentStatus) {
    case 'draft':
      textStatus = {label: 'Draft', value: 'badge-none'};
      break;
    case 'invited':
      textStatus = {label: 'In progress', value: 'badge-none'};
      break;
    case 'cosigning':
      textStatus = {label: 'Partially Signed', value: 'badge-error'};
      break;
    case 'signed':
      textStatus = {label: 'Pending Review', value: 'badge-complete'};
      break;
    case 'waiting':
      textStatus = {label: 'Countersignature pending', value: 'badge-complete'};
      break;
    case 'accepted':
      textStatus = {label: 'Complete', value: 'badge-complete'};
      break;
    default:
      textStatus = {label: investmentStatus, value: 'badge-none'};
  }

  $: priceDetails = $investorIncentivePlan[purchase.id];

  onMount(() => {
    investorIncentivePlan.load(purchase.id, dealId);
  });

  $: hasSavedInvestmentAmount = priceDetails?.saved_investment_amount > 0;
</script>

<div class="main-card" data-testid="main-card-purchase">
  <div class="main-card__info row">
    <div class="col-lg-3 col-sm-6 col-12 py-sm-0 py-1">
      <div class="first-line">{dealName}</div>
      <div class="second-line">For {investorName}</div>
    </div>
    <div class="col-lg-4 col-sm-6 col-12 py-sm-0 py-1">
      <div class="first-line">
        {new Intl.NumberFormat().format(numberOfSecurities)}
        {securityType}
      </div>
      <div class="second-line" data-testid="detail-purchased">
        {#if hasSavedInvestmentAmount}
          <s>
            {dollarMask(priceDetails.full_price.amount, currencySymbol)}
          </s>
        {/if}

        {currencySymbol}{pricePerSecurity}
        {currency} per {securityType}
      </div>

      {#if hasSavedInvestmentAmount}
        <div class="py-lg-0 pb-2 pt-1 label-test col-lg-10 col-12 px-0">
          <Label {dealId} investorId={purchase.id} />
        </div>
      {/if}
    </div>
    <div class="col-lg-3 col-sm-6 col-12 py-sm-0 py-1">
      <div class="first-line" data-testid="amount-purchased">
        {currencySymbol}{totalAmount}
        {currency}
      </div>
      <div class="second-line">
        {event.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </div>
    </div>
    <div class="col-lg-2 col-sm-6 col-12 py-sm-0 py-1 d-sm-block d-flex">
      <div class="{textStatus.value} status-container">
        <div class="status-dot" />
        <div class="status-text">{textStatus.label}</div>
      </div>
    </div>
  </div>
  <PurchaseRowFooter
    {investmentStatus}
    {subscriptionAgreementUrl}
    {summaryUrl}
    {documents}
    {volumeBonusDocumentUrl}
  />
</div>

<style lang="postcss">
  .main-card {
    width: 100%;
    height: auto;
    min-height: 4.75rem;
    margin-top: 0.5rem;
    background-color: #ffffff;
    padding: 1.7%;
    border-radius: 0.25rem;
    font-size: 0.875rem;
    line-height: 1.375rem;
    font-style: normal;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .main-card__info {
    margin-bottom: 0.938rem;
  }

  .notice {
    color: #8c8c8c;
    font-size: 0.813rem;
  }

  .first-line {
    font-weight: 600;
    color: #262626;
  }

  .second-line {
    font-weight: 500;
    color: #8c8c8c;
  }

  .status-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0.3rem 1rem;
    min-width: 7.5rem;
    width: max-content;
    height: 2rem;
    border-radius: 3.125rem;
    justify-content: space-evenly;
    position: relative;
    margin: auto;

    & > .container {
      display: flex;
    }
  }

  .status-text {
    font-weight: 500;
    display: flex;
    align-items: center;
    color: #123d3a;
  }

  .status-dot {
    width: 0.5rem;
    height: 0.5rem;
    background: #82bfe0;
    bottom: 0.125rem;
    position: relative;
    border-radius: 0.25rem;
    right: 0.125rem;
  }

  .badge-none {
    background-color: #f3f9fc;
    & .status-dot {
      background-color: #82bfe0;
    }
  }

  .badge-complete {
    background-color: #eaf5f4;
    & .status-dot {
      background-color: #2e9990;
    }
  }

  .badge-error {
    background-color: #fcefee;
    & .status-dot {
      background-color: #de5a54;
    }
  }
</style>
