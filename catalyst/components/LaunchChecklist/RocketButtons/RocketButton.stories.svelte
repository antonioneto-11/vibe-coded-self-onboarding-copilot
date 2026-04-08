<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {RocketButton} from '.';

  export const meta = {
    title: 'Molecules/Launch Checklist/Rocket Button',
    component: RocketButton,
  };
</script>

<Template>
  <div class="flex gap-x-6">
    <div>
      <div class="mb-2">
        <RocketButton label="Disabled" disabled />
      </div>
      <div class="mb-2">
        <RocketButton label="Enable" />
      </div>
      <div class="mb-2">
        <RocketButton label="Hover" />
      </div>
      <div class="mb-2">
        <RocketButton label="Active" active />
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
