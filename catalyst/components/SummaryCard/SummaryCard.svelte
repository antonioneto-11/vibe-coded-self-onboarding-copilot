<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Card} from 'Catalyst/components/Card';
  import {Badge} from 'Catalyst/components/Badge';
  import {type SummaryCardProps, summaryCardTvProps} from '.';

  export let title: SummaryCardProps['title'];
  export let value: SummaryCardProps['value'];
  export let valueLabel: SummaryCardProps['valueLabel'];
  export let annotations: SummaryCardProps['annotations'] = [];
  export let priority: SummaryCardProps['priority'] = undefined;
  export let onClick: SummaryCardProps['onClick'] = undefined;
  export let href: SummaryCardProps['href'] = undefined;

  $: summaryCardSlots = summaryCardTvProps({priority});
  $: klass = $$restProps.class;

  const PRIORITY_OPTIONS = {
    high: {label: 'High', icon: 'arrow_upward', semantic: 'error'},
    medium: {label: 'Medium', icon: 'arrow_upward', semantic: 'warning'},
    low: {label: 'Low', icon: 'arrow_downward', semantic: 'info'},
    default: null,
  } as const;

  $: priorityOptions = PRIORITY_OPTIONS[priority || 'default'];
</script>

<Card
  {...$$restProps}
  class={cn(summaryCardSlots.base(), klass)}
  data-testid={$$restProps['data-testid'] || 'summary-card'}
  {onClick}
  {href}
>
  <span class={summaryCardSlots.title()}>{title}</span>

  <div class={summaryCardSlots.valueContainer()}>
    <span class={summaryCardSlots.value()}>{value}</span>
    <span class={summaryCardSlots.valueLabel()}>{valueLabel}</span>
    {#if annotations.length > 0}
      <span class={summaryCardSlots.annotations()}>
        · {annotations.join(' · ')}
      </span>
    {/if}
  </div>
  {#if priorityOptions}
    <div class="flex justify-start">
      <Badge
        label={priorityOptions.label}
        semantic={priorityOptions.semantic}
        leadingIcon={true}
        customLeadingIconGlyph={priorityOptions.icon}
        size="24dp"
      />
    </div>
  {/if}
</Card>
