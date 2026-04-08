<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {steppedNavigationTvProps} from '.';
  import {Icon} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';

  export let steps: {
    label: string;
    active: boolean;
    complete: boolean;
    disabled: boolean;
    locked: boolean;
    step: number;
    onStepSelection: () => void;
  }[];

  export let expanded = false;
  export let sticky = false;

  $: klass = $$restProps.class;

  $: baseSteppedNavigationTvSlots = steppedNavigationTvProps({
    expanded,
  });

  const handleActiveStepChange = (step: (typeof steps)[number]) => {
    if (!step.locked && !step.disabled && !step.active) {
      step.onStepSelection();
    }
  };
</script>

<ul
  class={cn(baseSteppedNavigationTvSlots.container(), klass)}
  data-testid="stepped-navigation-container"
  class:sticky
>
  {#each steps as step}
    <li
      class={cn(baseSteppedNavigationTvSlots.step())}
      aria-label={step.label}
      data-testid={`step-${step.step}`}
    >
      <Button
        size="40dp"
        class={cn(
          baseSteppedNavigationTvSlots.button({
            active: step.active || step.complete,
            disabled: step.disabled,
            locked: step.locked,
          })
        )}
        on:click={() => handleActiveStepChange(step)}
        disabled={step.disabled}
      >
        {#if step.complete}
          <Icon name="check" size="24dp" />
        {:else}
          <p class="text-base">
            {step.step}
          </p>
        {/if}
      </Button>
    </li>
  {/each}
</ul>
