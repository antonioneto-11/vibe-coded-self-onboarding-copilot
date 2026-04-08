<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import type {MaterialSymbol} from 'material-symbols';

  /**
   * Reusable step indicator with icons and connectors.
   * Customize per-step content via the default slot which exposes:
   *   - `step`: the step object
   *   - `index`: the step index
   *   - `active`: whether the step is active
   */

  type StepItem = {
    icon?: MaterialSymbol;
    label?: string;
    active: boolean;
    currentStep?: boolean;
  };

  export let steps: StepItem[];
  export let ariaLabel: string = 'Progress steps';
  export let connectorMarginTop: string = '1.25rem';
  export let size: 'sm' | 'md' = 'md';
  let className = '';
  export {className as class};

  $: circleClass = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-10 h-10';

  $: stepClass = size === 'sm' ? 'min-w-0' : 'min-w-[6rem]';
</script>

<div
  class="flex items-center justify-center {className}"
  role="list"
  aria-label={ariaLabel}
>
  {#each steps as step, index}
    <div
      class="flex flex-col items-center gap-1 {stepClass}"
      role="listitem"
      aria-current={step.currentStep ? 'step' : undefined}
    >
      <div
        class="flex items-center justify-center rounded-full font-medium {circleClass}"
        class:active-md={step.active && size === 'md'}
        class:active-sm={step.active && size === 'sm'}
        class:inactive={!step.active}
      >
        {#if step.icon}
          <Icon name={step.icon} size="24dp" />
        {:else if step.label}
          {step.label}
        {/if}
      </div>
      <slot {step} {index} active={step.active} />
    </div>
    {#if index < steps.length - 1}
      <div
        class="flex-1 h-[1.5px] max-w-[2.5rem]"
        class:connector-active={step.active}
        class:connector-inactive={!step.active}
        style:margin-top={connectorMarginTop}
      />
    {/if}
  {/each}
</div>

<style lang="postcss">
  .active-md {
    color: var(--on-primary-container-default);
    background: var(--palettes-brand-color-100);
  }
  .active-sm {
    color: var(--palettes-neutral-0);
    background: var(--palettes-brand-color-400);
  }
  .inactive {
    color: var(--palettes-neutral-400);
    background: var(--palettes-neutral-100);
  }
  .connector-active {
    background: var(--palettes-brand-color-400);
  }
  .connector-inactive {
    background: var(--palettes-neutral-300);
  }
</style>
