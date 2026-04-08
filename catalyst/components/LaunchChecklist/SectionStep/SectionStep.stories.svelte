<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SectionStep} from '.';
  export const meta = {
    title: 'Molecules/Launch Checklist/Section Step',
    component: SectionStep,
  };
</script>

<Template>
  <div class="flex gap-x-6">
    <div>
      <div class="mb-4">
        <SectionStep label="Label" selected completed />
      </div>
      <div class="mb-4">
        <SectionStep label="Label" completed />
      </div>
      <div class="mb-4">
        <SectionStep label="Label" completed disabled />
      </div>
      <div class="mb-4">
        <SectionStep label="Label" selected />
      </div>
      <div class="mb-4">
        <SectionStep label="Label" />
      </div>
      <div class="mb-4">
        <SectionStep label="Label" disabled />
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
