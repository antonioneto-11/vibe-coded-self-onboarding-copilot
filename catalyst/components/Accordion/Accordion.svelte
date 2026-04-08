<script lang="ts">
  import {onMount, tick} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {slide, fade} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import {Icon} from 'Catalyst/components/Icon';
  import type {AccordionProps} from './index';
  import {accordionTvProps} from './index';

  export let step: AccordionProps['step'];
  export let completed: AccordionProps['completed'];
  export let active: AccordionProps['active'];
  export let locked: AccordionProps['locked'];
  export let disabled: AccordionProps['disabled'];
  export let onSelect: AccordionProps['onSelect'];

  let containerRef: HTMLDivElement;

  $: baseAccordionTvSlots = accordionTvProps({
    completed,
    active,
    locked,
    disabled,
  });

  const handleSelect = () => {
    if (!locked && !disabled && !active) {
      onSelect();
    }
  };

  const scrollToSection = () => {
    tick().then(() =>
      containerRef.scrollIntoView({block: 'start', behavior: 'smooth'})
    );
  };

  const handleContentTransitionEnd = () => {
    scrollToSection();
  };

  onMount(() => {
    if (active) {
      scrollToSection();
    }
  });
</script>

<div class={cn(baseAccordionTvSlots.container())} bind:this={containerRef}>
  <div
    class={cn(baseAccordionTvSlots.header())}
    on:click={handleSelect}
    on:keydown={event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleSelect();
      }
    }}
    tabindex={disabled ? -1 : 0}
    role="tab"
    data-testid="header"
  >
    <div class={cn(baseAccordionTvSlots.step())}>
      {#if completed}
        <Icon name="check" size="24dp" />
      {:else}
        <p data-testid="step">{step}</p>
      {/if}
    </div>
    <div class={cn(baseAccordionTvSlots.infoWrapper())}>
      <div class={cn(baseAccordionTvSlots.title())} data-testid="title">
        <slot name="title" />
        <div class={cn(baseAccordionTvSlots.arrow())}>
          {#if !locked && !disabled && !active}
            <Icon name="expand_more" size="24dp" density="compact" />
          {/if}
        </div>
      </div>
      {#if !active && completed && $$slots.summary}
        <div transition:fade={{duration: 150, easing: sineInOut}}>
          <div
            data-testid="summary"
            class={cn(baseAccordionTvSlots.summary())}
            transition:slide={{duration: 150, easing: sineInOut}}
          >
            <slot name="summary" />
          </div>
        </div>
      {/if}
    </div>
  </div>
  {#if active && $$slots.content}
    <div transition:fade={{duration: 150, easing: sineInOut}}>
      <div
        class={cn(baseAccordionTvSlots.content())}
        transition:slide={{duration: 150, easing: sineInOut}}
        on:introend={handleContentTransitionEnd}
        data-testid="content"
      >
        <slot name="content" />
      </div>
    </div>
  {/if}
</div>
