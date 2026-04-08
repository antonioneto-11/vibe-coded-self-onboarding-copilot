<script lang="ts">
  import {dollarMask} from 'Utility/formatters/mask';

  export let currency: string;
  export let customAmountRounded: number;
  export let currencySymbol: string;
</script>

<div>
  Your investment amount will be rounded up to <b
    >{currency} {dollarMask(customAmountRounded, currencySymbol)}</b
  >
</div>
