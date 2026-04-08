<script lang="ts">
  import Description from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Common/Description.svelte';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dollarMask} from 'Utility/formatters/mask';

  const tooltipText =
    "A non-accredited investor can purchase no more than 10% of the greater of the person's, alone or together with a spouse, annual income or net worth (excluding the value of the person's primary residence and any loans secured by the residence) for a Regulation A offering in a year.";

  const amount = dollarMask(
    $investor?.investment_amount,
    $deal?.currency_symbol
  );
  const netWorthThreshold = $investor?.investment_amount * 10;
  const netWorthThresholdAmount = dollarMask(
    netWorthThreshold,
    $deal?.currency_symbol
  );

  const description = `By investing ${amount}, you confirm that your annual income or net worth is at least ${netWorthThresholdAmount}.`;
</script>

<Description
  name="reg-a-form-non-accredited"
  drawerHeader="Non-accredited investor"
  {description}
  {tooltipText}
/>
