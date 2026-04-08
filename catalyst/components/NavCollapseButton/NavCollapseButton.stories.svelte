<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavCollapseButton} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Collapse Button',
    component: NavCollapseButton,
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <NavCollapseButton />
      <NavCollapseButton collapse />
    </div>
  </div>
</Template>

<Story name="Overview" />
