<script lang="ts">
  export let label: string;
  export let value: string;
  export let visibleLength: number;
  export let dataTestId: string;

  const split = (fullValue: string) => {
    if (fullValue.length <= visibleLength)
      return {
        masked: '*'.repeat(fullValue.slice(0, -1).length),
        visible: fullValue.slice(-1),
      };

    return {
      masked: '*'.repeat(fullValue.slice(0, -visibleLength).length),
      visible: fullValue.slice(-visibleLength),
    };
  };

  $: splitValue = split(value);
</script>

{#if splitValue.visible && splitValue.masked}
  <div class="flex flex-row gap-1" data-testid={dataTestId}>
    <p
      class="text-xs text-[--palettes-neutral-600] font-medium"
      data-testid="masked-item-label"
    >
      {label}:
    </p>
    <div class="flex flex-row">
      <p
        class="whitespace-nowrap text-xs text-[--palettes-neutral-75] font-normal bg-[--palettes-neutral-75] rounded-sm select-none"
        data-testid="masked-item-masked"
      >
        {splitValue.masked}
      </p>
      <p
        class="whitespace-nowrap text-xs text-[--palettes-neutral-600] font-normal"
        data-testid="masked-item-visible"
      >
        {splitValue.visible}
      </p>
    </div>
  </div>
{/if}
