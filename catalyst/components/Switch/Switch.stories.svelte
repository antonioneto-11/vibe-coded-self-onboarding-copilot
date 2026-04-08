<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Switch} from '.';

  export const meta = {
    title: 'Molecules/Switch',
    component: Switch,
  };
</script>

<Template>
  <div class="m-2 text-xs leading-9">
    Size 28dp
    <div class="flex gap-x-3">
      <Switch size="28dp" />
      <Switch size="28dp" disabled />
      <Switch size="28dp" checked />
      <Switch size="28dp" checked disabled />
    </div>
  </div>
  <div class="m-2 text-xs leading-9">
    Size 24dp (default)
    <div class="flex gap-x-3">
      <Switch />
      <Switch disabled />
      <Switch checked />
      <Switch checked disabled />
    </div>
  </div>
  <div class="m-2 text-xs leading-9">
    Size 20dp
    <div class="flex gap-x-3">
      <Switch size="20dp" />
      <Switch size="20dp" disabled />
      <Switch size="20dp" checked />
      <Switch size="20dp" checked disabled />
    </div>
  </div>
</Template>

<Story name="Overview" />
