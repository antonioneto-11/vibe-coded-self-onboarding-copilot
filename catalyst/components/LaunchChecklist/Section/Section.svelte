<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {SectionHeader} from 'Catalyst/components/LaunchChecklist/SectionHeader';
  import {SectionStep} from 'Catalyst/components/LaunchChecklist/SectionStep';
  import {type SectionProps, type SectionTvProps, sectionTvProps} from '.';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {slide} from 'svelte/transition';
  import {sineOut} from 'svelte/easing';
  import {currentChecklistStep} from 'Store/launchChecklistStore';
  import {selectSubStep} from 'Store/launchChecklistStore';

  export let index: SectionProps['index'];
  export let name: SectionProps['name'];
  export let label: SectionProps['label'];
  export let steps: SectionProps['steps'] = [];
  export let active: SectionTvProps['active'] = false;
  export let completed: SectionProps['completed'] = false;
  export let disabled: SectionProps['disabled'] = false;
  export let targetUrl: SectionProps['target'] = null;

  let currentActiveSubstep: number = 0;

  const dispatch = createEventDispatcher();

  const handleSelectSubStep = (index: number) => {
    currentActiveSubstep = index;
    currentChecklistStep.set(steps[index]);
  };

  const handleSelectSection = () => {
    if (disabled) return;

    if (targetUrl && window.location.pathname !== targetUrl) {
      window.location.href = targetUrl;
      return;
    }

    selectSubStep(steps);
    dispatch('select', name);
  };

  const setCompletedCount = (currentSteps: SectionProps['steps']): number => {
    if (currentSteps.length === 0) return +completed;

    return currentSteps.filter(({completed}) => completed).length;
  };

  const setTotalCount = (currentSteps: SectionProps['steps']): number => {
    if (currentSteps.length === 0) return 1;

    const activeSteps = currentSteps.filter(step => !step.disabled);

    return activeSteps.length;
  };

  $: currentActiveSubstep = steps.findIndex(
    step => step.label === $currentChecklistStep?.label
  );
  $: completedCount = setCompletedCount(steps);
  $: totalCount = setTotalCount(steps);
  $: sectionProps = sectionTvProps({active: active && steps.length > 1});
  $: klass = $$restProps.class;
</script>

<div class={cn(sectionProps.base(), klass)} data-testid="section-base">
  <div use:accessibilityClick={handleSelectSection}>
    <SectionHeader
      {label}
      count={completedCount}
      total={totalCount}
      topConnector={index !== 0}
      bottomConnector={!active || (active && steps.length === 0)}
      completed={completedCount === totalCount}
      selected={active && steps.length === 0}
      {disabled}
    />
  </div>
  {#if active && steps.length > 1}
    <div transition:slide={{duration: 100, easing: sineOut}}>
      {#if steps.length > 0}
        <div
          class={sectionProps.stepWrapper()}
          data-testid="section-step-wrapper"
        >
          {#each steps as step, idx}
            <SectionStep
              label={step.label}
              completed={step.completed}
              selected={idx === currentActiveSubstep}
              disabled={step.disabled}
              target={step.target}
              on:select={() => handleSelectSubStep(idx)}
            />
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>
