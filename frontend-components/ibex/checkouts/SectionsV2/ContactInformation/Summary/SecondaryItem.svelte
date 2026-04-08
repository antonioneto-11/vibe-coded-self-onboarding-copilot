<script lang="ts">
  export let label: string = '';
  export let value: string;
  export let nowrap: boolean = false;
  export let dataTestId: string;
</script>

<div class="flex flex-row gap-1" data-testid={dataTestId}>
  {#if label}
    <p
      class="text-xs text-[--palettes-neutral-600] font-medium"
      data-testid="secondary-item-label"
    >
      {label}:
    </p>
  {/if}
  <p
    class="text-xs text-[--palettes-neutral-600] font-normal"
    class:whitespace-nowrap={nowrap}
    data-testid="secondary-item-value"
  >
    {value}
  </p>
</div>
