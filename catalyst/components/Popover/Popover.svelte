<script lang="ts">
  import {Popover} from 'flowbite-svelte';
  import {noop} from 'lodash';
  import {cn} from 'Catalyst/cn';
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import {
    popoverSlotsBaseOffset,
    popoverSlotsBadgeLeadingIcon,
    popoverSlotsBadgeSize,
  } from 'Catalyst/tokens/output/popover';
  import type {PopoverProps} from '.';
  import {DEFAULT_ARROW_SIZE, ONE_REM_IN_PX, popoverTvProps} from '.';

  type $$Props = PopoverProps;

  export let badgeLabel: $$Props['badgeLabel'] = '';
  export let badgeSemantic: $$Props['badgeSemantic'] = 'success';
  export let header: $$Props['header'] = '';
  export let placement: $$Props['placement'] = 'bottom';
  export let onClose: $$Props['onClose'] = noop;

  const popoverTvSlots = popoverTvProps();

  const klass = $$restProps.class;
</script>

<Popover
  {...$$restProps}
  on:show
  class={cn(
    popoverTvSlots.base(),
    'z-50',
    klass,
    placement === 'bottom' &&
      '[&>div:last-child]:bg-[--popover-slots-header-surface]'
  )}
  defaultClass="p-0"
  offset={parseFloat(popoverSlotsBaseOffset) * ONE_REM_IN_PX +
    DEFAULT_ARROW_SIZE}
  {placement}
  shadow={false}
>
  {#if header}
    <div class={popoverTvSlots.header()}>
      <span class={popoverTvSlots.label()}>
        <span>{header}</span>
      </span>
      {#if badgeLabel}
        <Badge
          label={badgeLabel}
          semantic={badgeSemantic}
          leadingIcon={!!JSON.parse(popoverSlotsBadgeLeadingIcon)}
          size={popoverSlotsBadgeSize}
          {onClose}
        />
      {/if}
    </div>
  {/if}
  <slot />
</Popover>
