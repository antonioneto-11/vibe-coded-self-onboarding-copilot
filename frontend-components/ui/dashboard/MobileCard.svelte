<script lang="ts">
  export let companiesCount: number;
  export let transactionsCount: number;
  import MobileCardContent from 'Ui/dashboard/MobileCardContent.svelte';
</script>

<div class="wrapper">
  <MobileCardContent title="Companies" {transactionsCount}
    >{companiesCount}</MobileCardContent
  >
  <MobileCardContent title="Investments" {transactionsCount}
    >{transactionsCount}</MobileCardContent
  >
</div>

<style>
  .wrapper {
    display: grid;
    grid-template-rows: 1fr 1fr;
    padding: 0.625rem 1.1875rem;
    background: rgba(240, 240, 240, 0.5);
    border: 1px solid #f0f0f0;
    box-shadow: 0px 0px 5px rgba(99, 131, 162, 0.15);
    border-radius: 10px;
  }
</style>
