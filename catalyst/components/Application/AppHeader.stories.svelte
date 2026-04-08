<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import AppHeader from './AppHeader.svelte';

  export const meta = {
    title: 'DesignSystem/Application/AppHeader',
    component: AppHeader,
  };
</script>

<Template let:args>
  <AppHeader {...args}>
    <div slot="left">LEFT</div>
    <div slot="center">CENTER</div>
    <div slot="right">RIGHT</div>
  </AppHeader>
</Template>

<Story name="Overview" />
