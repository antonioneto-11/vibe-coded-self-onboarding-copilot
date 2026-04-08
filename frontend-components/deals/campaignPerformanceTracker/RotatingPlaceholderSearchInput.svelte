<script lang="ts">
  import {SearchInput} from 'Catalyst/components/SearchInput';
  import {onDestroy} from 'svelte';
  import {getTestCategoryLabel} from 'Utility/campaignPerformanceTracker';

  export let placeholders: string[] = [
    getTestCategoryLabel('campaign_name'),
    getTestCategoryLabel('ad_set_group_name'),
    getTestCategoryLabel('ad_name'),
  ];
  export let rotationInterval: number = 3000;
  export let value: string = '';
  export let disabled: boolean = false;
  export let inputTestId: string = 'rotating-placeholder-search-input';

  const ANIMATION_DURATION = 300;

  let currentIndex = 0;
  let intervalId: ReturnType<typeof setInterval> | null = null;
  let animationTimeoutId: ReturnType<typeof setTimeout> | null = null;
  let isAnimating = false;

  $: if (placeholders.length > 0 && currentIndex >= placeholders.length) {
    currentIndex = 0;
  }
  $: currentPlaceholder = placeholders[currentIndex] ?? '';
  $: showPlaceholder = !value && placeholders.length > 0;
  $: shouldRotate = showPlaceholder && placeholders.length > 1 && !disabled;

  $: if (shouldRotate) {
    startRotation();
  } else {
    stopRotation();
  }

  const rotatePlaceholder = (): void => {
    if (isAnimating) return;
    isAnimating = true;
    animationTimeoutId = setTimeout(() => {
      currentIndex = (currentIndex + 1) % placeholders.length;
      isAnimating = false;
      animationTimeoutId = null;
    }, ANIMATION_DURATION);
  };

  const startRotation = (): void => {
    if (intervalId) return;
    intervalId = setInterval(rotatePlaceholder, rotationInterval);
  };

  const stopRotation = (): void => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (animationTimeoutId) {
      clearTimeout(animationTimeoutId);
      animationTimeoutId = null;
    }
    isAnimating = false;
  };

  onDestroy(stopRotation);
</script>

<div
  class="relative w-[280px]"
  data-testid="rotating-placeholder-search-container"
>
  <SearchInput
    bind:value
    placeholder=""
    {disabled}
    {inputTestId}
    on:input
    on:clear
    on:focus
    on:blur
  />

  {#if showPlaceholder}
    <div
      class="absolute inset-0 flex items-center pointer-events-none pl-10 text-[--base-input-slots-placeholder-color] [font:--base-input-slots-placeholder-typography] font-[--base-input-slots-placeholder-font-weight] overflow-hidden"
      data-testid="rotating-placeholder-text"
    >
      <span class="shrink-0">Search by&nbsp;</span>
      <span
        class="transition-all duration-300 ease-in-out {isAnimating
          ? 'opacity-0 -translate-y-2'
          : 'opacity-100 translate-y-0'}"
        data-testid="rotating-placeholder-value"
      >
        {currentPlaceholder}
      </span>
    </div>
  {/if}
</div>
