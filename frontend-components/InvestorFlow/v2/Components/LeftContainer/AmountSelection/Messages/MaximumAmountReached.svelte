<script lang="ts">
  import {dollarMask} from 'Utility/formatters/mask';

  export let currency: string;
  export let maximumInvestment: number;
  export let currencySymbol: string;
</script>

<div>
  Maximum investment amount is {currency}
  {dollarMask(maximumInvestment / 100, currencySymbol)}.
</div>
