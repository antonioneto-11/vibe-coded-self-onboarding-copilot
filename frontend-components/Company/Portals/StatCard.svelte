<script lang="ts">
  import {Icon, type IconProps} from 'Catalyst/components/Icon';
  import {Tooltip} from 'Catalyst/components/Tooltip';

  export let value: string | number;
  export let label: string;
  export let iconName: IconProps['name'];
  export let tooltipText: string | null = null;
  export let statId: string;

  $: hasTooltip = tooltipText !== null;
</script>

<div
  class="flex items-start gap-3.5 justify-start xl:justify-center group"
  id={statId}
>
  <div class="icon-wrapper">
    <Icon name={iconName} size="24dp" filled={true} />
  </div>
  <div class="flex flex-col gap-0.5">
    <span
      class="text-xl font-medium text-slate-800 leading-tight whitespace-nowrap"
    >
      {value}
    </span>
    <span
      class="text-xs font-medium text-slate-400 uppercase tracking-wide whitespace-nowrap"
    >
      {label}
    </span>
  </div>
</div>
{#if hasTooltip}
  <Tooltip triggeredBy="#{statId}" placement="bottom">
    {tooltipText}
  </Tooltip>
{/if}

<style lang="postcss">
  .icon-wrapper {
    @apply flex items-center justify-center w-12 h-12 rounded-[10px] shrink-0 opacity-70 transition-opacity duration-200;
    background-color: var(--primary-container-default, #e2f4f1);
    color: var(--on-primary-container-default, #006a62);
  }

  .group:hover .icon-wrapper {
    @apply opacity-100;
  }
</style>
