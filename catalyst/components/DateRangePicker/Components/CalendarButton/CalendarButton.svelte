<script lang="ts">
  import {melt} from '@melt-ui/svelte';
  import {cn} from 'Catalyst/cn';
  import {type CalendarButtonProps, calendarButtonTvProps} from '.';

  export let day: CalendarButtonProps['day'];
  export let meltCell: CalendarButtonProps['meltCell'];
  export let state: CalendarButtonProps['state'] =
    calendarButtonTvProps.defaultVariants.state;

  $: calendarButtonSlots = calendarButtonTvProps({state});
</script>

<button
  use:melt={meltCell}
  class={cn(calendarButtonSlots.base())}
  data-testid="calendar-button"
  on:click
>
  <span class={cn(calendarButtonSlots.label())}>{day}</span>
</button>
