<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import AppBackground from './AppBackground.svelte';

  export const meta = {
    title: 'DesignSystem/Application/AppBackground',
    component: AppBackground,
  };
</script>

<Template let:args>
  <AppBackground {...args}>Hello, world!</AppBackground>
</Template>

<Story name="Overview" />
