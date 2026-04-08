<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {MenuItemAvatarImage} from '.';
  import {Menu} from '../Menu';

  export const meta = {
    title: 'Organisms/Menu/Menu Item Avatar Image',
    component: MenuItemAvatarImage,
  };
</script>

<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
</script>

<Template>
  <Button label="Trigger" />
  <Menu style="companyDropdown">
    <MenuItemAvatarImage
      header="really long header really long header really long header"
      label="really long label really long label really long label"
    />
  </Menu>
</Template>

<Story name="Overview" />
