<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {
    accreditInvestor,
    approveSearchEntities,
    revertAutoApproval,
  } from 'Utility/investors/ai/investmentApproval';
  import type {Deal} from 'Types/deals/deals';

  export let investor_id: string;
  export let deal_id: string;
  export let dealInfo: Deal;

  $: is506cDeal = dealInfo?.deal_type === 'reg_d_506_c';

  const handleRevert = async () => {
    if (
      confirm(
        'Are you sure you want to revert the auto-approval? This will set all auto-approved search entities back to incomplete status and revert AML verification.'
      )
    ) {
      await revertAutoApproval(deal_id, investor_id);
    }
  };
</script>

{#if is506cDeal}
  <Button
    on:click={() => accreditInvestor(deal_id, investor_id)}
    class="mt-4"
    data-testid="approve-506c-verification"
  >
    <Icon name="check_circle" size="24dp" class="mr-2" />
    Approve 506c verification
  </Button>
{/if}
<Button
  on:click={() => approveSearchEntities(deal_id, investor_id)}
  class="mt-4"
  data-testid="approve-search-entities"
>
  <Icon name="check_circle" size="24dp" class="mr-2" />
  Approve search entities
</Button>
{#if !is506cDeal}
  <Button
    on:click={handleRevert}
    class="mt-4"
    color="danger"
    data-testid="revert-auto-approval"
  >
    <Icon name="undo" size="24dp" class="mr-2" />
    Revert Auto-Approval
  </Button>
{/if}
