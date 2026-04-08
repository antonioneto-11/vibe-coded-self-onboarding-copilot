<script lang="ts">
  import type {Section} from 'Store/ibex/checkouts/sectionsStore';
  import {
    openSection,
    onCloseState,
    canOpenSection,
    allPreviousSectionsFinished,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    SectionsId,
    SectionsTitle,
    sectionsStore,
  } from 'Store/ibex/checkouts/sectionsStore';
  import {dmCheckoutElement} from 'Store/embedded/embeddedFlowStore';
  import Accordion from 'Catalyst/components/Accordion/Accordion.svelte';
  import SteppedNavigation from 'Catalyst/components/SteppedNavigation/SteppedNavigation.svelte';
  import {onMount} from 'svelte';
  import {stickySteppedNavigation} from 'Store/embedded/embeddedFlowStore';

  const getSectionTitle = (section: Section) => {
    if (section.id === SectionsId.STAGE_CONTACT_INFORMATION) {
      return SectionsTitle.STAGE_INVESTOR_DETAILS;
    }

    return section.title;
  };

  $: sections = $sectionsStore.map((section, index) => ({
    id: section.id,
    step: index + 1,
    completed: section.finished,
    locked: !canOpenSection(section),
    disabled: !allPreviousSectionsFinished(section) || section.disabled,
    active: section.opened,
    title: getSectionTitle(section),
    component: section.component,
    openSection: () => openSection(section),
    onCloseState: () => onCloseState(section),
  }));

  $: steps = sections.map(section => ({
    label: section.title,
    active: section.active,
    complete: section.completed,
    disabled: section.disabled,
    locked: section.locked,
    step: section.step,
    onStepSelection: () => section.openSection(),
  }));

  let expanded = false;
  let sentinel: HTMLElement;

  const observer = new IntersectionObserver(
    ([entry]) => {
      expanded = !entry.isIntersecting;
    },
    {
      rootMargin: '-1px 0px 0px 0px',
      threshold: 0,
    }
  );

  onMount(() => {
    if ($stickySteppedNavigation) {
      observer.observe(sentinel);
    }

    if ($dmCheckoutElement) {
      $dmCheckoutElement.classList.add('step-navigation');
    }

    return () => {
      observer.disconnect();

      if ($dmCheckoutElement) {
        $dmCheckoutElement.classList.remove('step-navigation');
      }
    };
  });
</script>

{#if $stickySteppedNavigation}
  <div style="height: 1px; margin-top: -1px" bind:this={sentinel} />
{/if}

<SteppedNavigation
  {steps}
  bind:expanded
  sticky={$stickySteppedNavigation}
  class="mb-[2.625rem]"
/>

<div
  class="flex flex-col gap-4 px-[1rem]"
  data-testid="stepped-navigation-checkout-container"
>
  {#each sections as section}
    <div data-testid={`open-${section.id}-section`}>
      <Accordion
        step={section.step}
        completed={section.completed}
        locked={section.locked}
        disabled={section.disabled}
        active={section.active}
        onSelect={section.openSection}
      >
        <p slot="title">{section.title}</p>
        <div slot="summary">
          <div class="component">
            <svelte:component
              this={section.component}
              opened={false}
              id={section.id}
              onFinish={() => {}}
              openSection={() => {}}
              scrollToSection={() => {}}
            />
          </div>
        </div>
        <div slot="content">
          <div class="component">
            <svelte:component
              this={section.component}
              opened
              id={section.id}
              onFinish={section.onCloseState}
              openSection={() => {}}
              scrollToSection={() => {}}
            />
          </div>
        </div>
      </Accordion>
    </div>
  {/each}
</div>
