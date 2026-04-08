<script lang="ts">
  import {onMount} from 'svelte';
  import {kinds} from 'Utility/deals/progress/progressKinds';
  import {
    investorFunnelStore,
    currentKind,
  } from 'Store/deals/progress/progressStore';
  import DropdownSelector from 'Catalyst/components/DropdownSelector/DropdownSelector.svelte';

  const onSelect = (event: CustomEvent) => {
    const kind = event.detail;

    currentKind.setKind(kind);
  };

  onMount(() => {
    investorFunnelStore.getInvestorFunnel();
  });
</script>

<DropdownSelector
  currentValue={$currentKind}
  options={kinds}
  on:select={onSelect}
/>
