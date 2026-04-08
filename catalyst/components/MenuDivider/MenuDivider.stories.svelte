<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {MenuDivider} from '.';

  export const meta = {
    title: 'Organisms/Menu/Menu Divider',
    component: MenuDivider,
  };
</script>

<Template>
  <MenuDivider />
</Template>

<Story name="Overview" />
