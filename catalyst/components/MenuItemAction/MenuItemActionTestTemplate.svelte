<script lang="ts">
  import Button from '../Button/Button.svelte';
  import Menu from '../Menu/Menu.svelte';
  import MenuItemAction from './MenuItemAction.svelte';
</script>

<Button label="Trigger" />
<Menu style="actionDropdown">
  <MenuItemAction label="Label" leadingIcon="local_fire_department" />
</Menu>
