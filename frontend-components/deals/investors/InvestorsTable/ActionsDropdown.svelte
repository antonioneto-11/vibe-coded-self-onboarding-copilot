<script lang="ts">
  import {writable} from 'svelte/store';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {Menu} from 'Catalyst/components/Menu';
  import {setActionsDropdownContext} from './actionsDropdownContext';

  export let disabled: boolean = false;

  let menuOpen = false;

  const menuOpenStore = writable(false);
  $: menuOpenStore.set(menuOpen);

  setActionsDropdownContext({
    closeMenu: () => {
      menuOpen = false;
    },
    menuOpen: {subscribe: menuOpenStore.subscribe},
  });
</script>

<IconButton
  icon="more_vert"
  style="standard"
  size="md"
  {disabled}
  data-testid="actions-dropdown-trigger"
/>
<Menu bind:open={menuOpen} style="default">
  <slot />
</Menu>
