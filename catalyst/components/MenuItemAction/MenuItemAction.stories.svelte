<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {MenuItemAction} from '.';
  import {Menu} from '../Menu';

  export const meta = {
    title: 'Organisms/Menu/Menu Item Action',
    component: MenuItemAction,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <Button label="Trigger" />
  <Menu style="actionDropdown">
    <MenuItemAction label="Label" leadingIcon="local_fire_department" />
  </Menu>
</Template>

<Story name="Overview" />
