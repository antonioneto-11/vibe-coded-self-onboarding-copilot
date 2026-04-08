<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import SteppedNavigation from './SteppedNavigation.svelte';
  import {onMount} from 'svelte';

  export const meta = {
    title: 'Organisms/Stepped Navigation',
    component: SteppedNavigation,
  };
</script>

<script lang="ts">
  const steps = [
    {
      label: 'Investment Amount',
      active: true,
      complete: false,
      disabled: false,
      locked: false,
      step: 1,
      onStepSelection: () => {
        steps[0].active = false;
      },
    },
    {
      label: 'Contact Information',
      active: false,
      complete: false,
      disabled: false,
      locked: false,
      step: 2,
      onStepSelection: () => {
        steps[1].active = true;
        if (steps[1].complete) {
          steps[1].complete = false;
        }
        steps[0].locked = true;
        steps[0].complete = true;
      },
    },
    {
      label: 'Verifications',
      active: false,
      complete: false,
      disabled: false,
      locked: false,
      step: 3,
      onStepSelection: () => {
        steps[2].active = true;
        if (steps[2].complete) {
          steps[2].complete = false;
        }
        steps[1].complete = true;
        steps[3].disabled = false;
        steps[3].locked = false;
      },
    },
    {
      label: 'Payment',
      active: false,
      complete: false,
      disabled: true,
      locked: true,
      step: 4,
      onStepSelection: () => {
        steps[3].active = true;
        steps[2].complete = true;
      },
    },
  ];

  let sentinel: HTMLElement;
  let expanded = false;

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
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  });
</script>

<Template>
  <div class="flex flex-col gap-4">
    <p>Inline example (sticky: false)</p>
    <div class="bg-[#fafafa] p-4">
      <SteppedNavigation {steps} />
    </div>

    <p>Sticky example</p>

    <div class="relative h-[400px] bg-[#fafafa] overflow-y-auto p-4">
      <div style="height: 1px; margin-top: -1px" bind:this={sentinel} />
      <SteppedNavigation {steps} bind:expanded />
      <div class="mt-8 space-y-4">
        {#each [1, 2, 3, 4] as _}
          <div class="p-4 bg-white rounded border h-[400px]">
            scrollable content {_}
          </div>
        {/each}
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
