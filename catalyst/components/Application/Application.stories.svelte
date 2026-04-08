<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import Application from './Application.svelte';

  export const meta = {
    title: 'DesignSystem/Application/Application',
    component: Application,
  };
</script>

<Template let:args>
  <Application {...args}>
    <div slot="header-left">LEFT</div>
    <div slot="header-center">CENTER</div>
    <div slot="header-right">RIGHT</div>
    <div slot="content">CONTENT</div>
    <div slot="panel">PANEL</div>
  </Application>
</Template>

<Story name="Overview" />
