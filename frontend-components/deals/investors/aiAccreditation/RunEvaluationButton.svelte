<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {searchAccreditation} from 'Utility/investors/ai/investmentApproval';

  export let text: string = 'Run evaluation';
  export let investor_id: string;
  export let deal_id: string;
</script>

<Button on:click={() => searchAccreditation(deal_id, investor_id)} class="mt-4">
  <Icon name="refresh" size="24dp" class="mr-2" />
  {text}
</Button>
