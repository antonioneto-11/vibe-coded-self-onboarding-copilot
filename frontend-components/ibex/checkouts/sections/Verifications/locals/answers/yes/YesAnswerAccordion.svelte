<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  const dispatch = createEventDispatcher();

  export let position = 1;
  export let heading = 'PLACEHOLDER HEADING';
  export let isOpen = false;

  const handleToggle = () => {
    dispatch('toggle', {isOpen, position});
  };
</script>

<section
  class={cn(
    '!p-4 shadow-xs !border !rounded-lg !cursor-default',
    isOpen
      ? 'border-[var(--palettes-brand-color-400,_#29A1973D)]'
      : 'border-[var(--palettes-neutral-100,_#EAECF0)] !cursor-pointer'
  )}
  data-testid={`yes-answer-accordion-${position}-${heading}`}
  use:accessibilityClick={handleToggle}
>
  <header class="flex items-center justify-between">
    <div class="!mr-2 flex items-center">
      <div
        class={cn(
          'size-7 p-1 rounded-full text-xs font-medium !border flex items-center justify-center text-center',
          isOpen
            ? 'bg-[var(--palettes-brand-color-50,_#29A19714)] text-[var(--palettes-brand-color-500,_#29A197)] border-[var(--palettes-brand-color-200,_#29A1973D)]'
            : 'bg-[var(--palettes-brand-color-0,_#FFFFFF)] text-[var(--palettes-neutral-300,_#98A2B3)] border-[var(--palettes-neutral-100,_#E7E5E4)]'
        )}
        data-testid={`yes-answer-accordion-${position}-${heading}-position`}
      >
        {position}
      </div>
      <span
        class="!ml-2 text-sm text-[var(--palettes-neutral-900,_#1D2939)] font-medium"
      >
        {heading}
      </span>
    </div>
    {#if isOpen}
      <slot name="header-decoration" />
    {/if}
  </header>
  {#if isOpen}
    <slot name="body" />
  {/if}
</section>
