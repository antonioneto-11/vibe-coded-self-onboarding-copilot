<script lang="ts">
  import {onDestroy, onMount} from 'svelte';

  import {cn} from 'Catalyst/cn';
  import {type CountdownTimerProps, countdownTimerTvProps} from './index';

  type $$Props = CountdownTimerProps;

  function calculateTimeRemaining(endAt: string): {
    diff: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } {
    const now = Date.now();
    const end = new Date(endAt).getTime();
    const diff = end - now;

    if (!Number.isFinite(diff) || diff <= 0) {
      return {diff: 0, days: 0, hours: 0, minutes: 0, seconds: 0};
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {diff, days, hours, minutes, seconds};
  }

  const pad = (n: number) => n.toString().padStart(2, '0');

  const SEGMENTS = [
    {key: 'days' as const, label: 'DAYS'},
    {key: 'hours' as const, label: 'HOURS'},
    {key: 'minutes' as const, label: 'MINS'},
    {key: 'seconds' as const, label: 'SECS'},
  ] as const;

  export let endAt: CountdownTimerProps['endAt'];
  export let variant: CountdownTimerProps['variant'] =
    countdownTimerTvProps.defaultVariants.variant;

  let timeRemaining = calculateTimeRemaining(endAt);
  let intervalId: ReturnType<typeof setInterval> | null = null;

  $: slots = countdownTimerTvProps({
    variant: variant ?? countdownTimerTvProps.defaultVariants.variant,
  });

  $: displayValues = {
    days: timeRemaining.days.toString(),
    hours: pad(timeRemaining.hours),
    minutes: pad(timeRemaining.minutes),
    seconds: pad(timeRemaining.seconds),
  };

  onMount(() => {
    const tick = () => {
      timeRemaining = calculateTimeRemaining(endAt);
      if (timeRemaining.diff <= 0 && intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };
    tick();
    intervalId = setInterval(tick, 1000);
  });

  onDestroy(() => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  });

  $: klass = $$restProps.class;
</script>

<div
  {...$$restProps}
  class={cn(slots.container(), klass)}
  data-testid="countdown-timer"
>
  {#each SEGMENTS as segment, i}
    {#if i > 0}
      <span class={slots.separator()} data-testid="countdown-timer-separator">
        :
      </span>
    {/if}
    <div
      class={slots.segment()}
      data-testid="countdown-timer-segment-{segment.key}"
    >
      <div class={slots.segmentContent()}>
        <span class={slots.number()}>{displayValues[segment.key]}</span>
        <span class={slots.label()}>{segment.label}</span>
      </div>
    </div>
  {/each}
</div>
