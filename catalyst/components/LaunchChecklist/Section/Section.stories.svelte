<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Section} from '.';

  export const meta = {
    title: 'Molecules/Launch Checklist/Section',
    component: Section,
  };

  const label = 'Label';

  const multiSteps = [
    {label: 'Step 1', isComplete: true},
    {label: 'Step 2', isComplete: false},
  ];

  const singleSteps = [{label: 'Step 1', isComplete: false}];

  const completeSteps = [
    {label: 'Step 1', isComplete: true},
    {label: 'Step 2', isComplete: true},
  ];

  const handleSelect = event => {
    console.log('Current section:', event.detail);
  };
</script>

<Template>
  <div class="flex gap-x-6 flex-col">
    <div class="flex gap-x-6 flex-row">
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">No active</p>
        <Section
          index={5}
          {label}
          steps={multiSteps}
          active={false}
          on:select={handleSelect}
        />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">Active</p>
        <Section
          index={5}
          {label}
          steps={multiSteps}
          active
          on:select={handleSelect}
        />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">
          No active (First item)
        </p>
        <Section
          {label}
          steps={multiSteps}
          active={false}
          on:select={handleSelect}
        />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">
          Active (First item)
        </p>
        <Section {label} steps={multiSteps} active on:select={handleSelect} />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">
          Complete - No active
        </p>
        <Section
          index={5}
          {label}
          steps={completeSteps}
          active={false}
          on:select={handleSelect}
        />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">Complete - Active</p>
        <Section
          index={5}
          {label}
          steps={completeSteps}
          active
          on:select={handleSelect}
        />
      </div>
    </div>
    <div class="flex gap-x-6 align-row">
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">No active</p>
        <Section
          index={5}
          {label}
          steps={singleSteps}
          active={false}
          on:select={handleSelect}
        />
      </div>
      <div class="mb-2">
        <p class="font-medium mt-2 mb-5 text-sm leading-9">Active</p>
        <Section
          index={5}
          {label}
          steps={singleSteps}
          active
          on:select={handleSelect}
        />
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
