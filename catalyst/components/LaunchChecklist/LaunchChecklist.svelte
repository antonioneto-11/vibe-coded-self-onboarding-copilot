<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {RocketButton} from 'Catalyst/components/LaunchChecklist/RocketButtons';
  import {Section} from 'Catalyst/components/LaunchChecklist/Section';
  import {launchChecklistTvProps} from '.';
  import type {LaunchChecklistSection} from 'Store/launchChecklistStore';
  import {
    currentChecklistSection,
    currentChecklistStep,
    selectSection,
  } from 'Store/launchChecklistStore';

  export let progress: LaunchChecklistSection[] = [];
  export let launchLabel: string = 'Ready to Launch';
  export let selectedSection: string = '';
  export let lockSteps: boolean = false;
  export let enableSectionFromStore: boolean = false;

  const dispatch = createEventDispatcher();

  const setCurrentStep = (section: LaunchChecklistSection) => {
    if (section.substeps.length > 0) {
      const incompleteSectionIndex = section.substeps.findIndex(
        step => !step.completed
      );
      const index = incompleteSectionIndex === -1 ? 0 : incompleteSectionIndex;
      const subStep = section.substeps[index];
      currentChecklistStep.set(subStep);
    }
  };

  const onSectionChange = (event: CustomEvent, index: number) => {
    if (!lockSteps) {
      if (enableSectionFromStore) {
        selectSection(progress, event.detail);
      } else {
        selectedSection = event.detail;
      }
      setCurrentStep(progress[index]);
      dispatch('sectionChange', {section: progress[index]});
    }
  };

  $: getActive = (sectionName: string): boolean => {
    if (enableSectionFromStore) {
      return $currentChecklistSection?.name === sectionName;
    }

    return selectedSection === sectionName;
  };

  $: completedProgress = progress.reduce(
    (acc, section) => acc && (!section.optional ? section.completed : true),
    true
  );
  $: launchChecklistProps = launchChecklistTvProps();
  $: klass = $$restProps.class;
  onMount(() => {
    if (!$currentChecklistSection) {
      selectSection(
        progress,
        window.location.pathname.split('/').at(-1),
        window.location.hash
      );
    }
  });
</script>

<div
  class={cn(launchChecklistProps.base(), klass)}
  data-testid="launch-checklist-base"
>
  {#each progress as section, index}
    <Section
      {index}
      name={section.name}
      label={section.label}
      steps={section.substeps}
      active={getActive(section.name)}
      completed={section.completed}
      disabled={section.disabled}
      targetUrl={section.target}
      on:select={event => onSectionChange(event, index)}
    />
  {/each}
  <RocketButton disabled={!completedProgress} label={launchLabel} on:finish />
</div>
