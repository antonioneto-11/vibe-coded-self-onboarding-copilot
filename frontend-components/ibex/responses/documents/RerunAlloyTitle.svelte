<script lang="ts">
  import StatusBadge from 'Components/deals/investors/BackgroundChecks/StatusBadge.svelte';

  export let title: string;
  export let statusTxt: string;
  export let color: string;
</script>

<div
  class="rerun-alloy-title d-flex flex-row justify-content-between align-items-center"
>
  <p class="identity-verification">{title}</p>

  {#if statusTxt}
    <StatusBadge text={statusTxt} {color} />
  {/if}
</div>

<style lang="scss">
  .identity-verification {
    font-weight: 500;
    font-size: 1rem;
    margin-bottom: 0;
    color: var(--palettes-neutral-700, #101828);
  }
</style>
