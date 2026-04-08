<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Badge} from 'Catalyst/components/Badge';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import {
    timelineTvProps,
    type TimelineItem,
    type TimelineProps,
  } from './index';
  import {cn} from 'Catalyst/cn';

  export let items: TimelineItem[] = [];
  export let position: TimelineProps['position'] = 'right';

  const timelineTvSlots = timelineTvProps({position});
</script>

<div class={cn(timelineTvSlots.base())} data-testid="timeline-container">
  {#each items as item, index}
    <div class={cn(timelineTvSlots.item())}>
      <div class="w-20 flex-shrink-0 text-right flex flex-col gap-px">
        <p class={cn(timelineTvSlots.date(), 'whitespace-nowrap')}>
          {item.date}
        </p>
        <p class={cn(timelineTvSlots.time(), 'whitespace-nowrap')}>
          {item.time}
        </p>
      </div>
      <div class="flex flex-col items-center flex-shrink-0">
        <Icon name="circle" class="text-[#DCDFEA]" />
        {#if index !== items.length - 1}
          <div class={cn(timelineTvSlots.connector())} />
        {/if}
      </div>
      <div class="flex flex-col mb-6 gap-1 flex-1 min-w-0">
        <div class="flex justify-between items-center gap-2">
          <p class={cn(timelineTvSlots.title())}>{item.title}</p>
          {#if item.badgeLabel && item.badgeSemantic}
            {#key `${item.badgeLabel}-${item.badgeSemantic}`}
              <Badge
                label={item.badgeLabel}
                semantic={item.badgeSemantic}
                size="sm"
              />
              {#if item.badgeTooltip}
                <Tooltip label={item.badgeTooltip} placement="left" />
              {/if}
            {/key}
          {/if}
        </div>
        <div class="flex flex-col gap-1">
          <slot name="content" {item} {index} />
        </div>
      </div>
    </div>
  {/each}
</div>
