<script lang="ts">
  import {centsToString} from 'Utility/formatters/currency';

  export let minimumInvestment: number;
  export let currencySymbol: string;
</script>

<div>
  Minimum investment {currencySymbol}{centsToString(minimumInvestment)}
</div>
