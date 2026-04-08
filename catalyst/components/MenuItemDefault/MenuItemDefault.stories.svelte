<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {MenuItemDefault} from '.';
  import {Menu} from '../Menu';

  export const meta = {
    title: 'Organisms/Menu/Menu Item Default',
    component: MenuItemDefault,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <Button label="Trigger" />
  <Menu style="default">
    <MenuItemDefault label="Label" leadingIcon="local_fire_department" />
  </Menu>
</Template>

<Story name="Overview" />
