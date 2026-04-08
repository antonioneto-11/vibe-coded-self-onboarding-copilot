<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavActionButton} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Action Button',
    component: NavActionButton,
  };
</script>

<Template>
  <div class="space-y-4">
    <div class="flex items-center space-x-4">
      <NavActionButton />
      <NavActionButton collapse />
      <NavActionButton label="Label" />
      <NavActionButton collapse label="Label" />
    </div>
  </div>
</Template>

<Story name="Overview" />
