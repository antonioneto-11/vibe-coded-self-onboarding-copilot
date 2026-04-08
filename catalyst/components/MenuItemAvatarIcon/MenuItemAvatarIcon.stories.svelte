<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {MenuItemAvatarIcon} from '.';
  import {Menu} from '../Menu';

  export const meta = {
    title: 'Organisms/Menu/Menu Item Avatar Icon',
    component: MenuItemAvatarIcon,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <Button label="Trigger" />
  <Menu style="companyDropdown">
    <MenuItemAvatarIcon icon="local_fire_department" label="Label" />
    <MenuItemAvatarIcon
      icon="local_fire_department"
      label="Label"
      trailingIcon
    />
  </Menu>
</Template>

<Story name="Overview" />
