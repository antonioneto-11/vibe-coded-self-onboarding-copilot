<script lang="ts">
  import {onMount} from 'svelte';
  import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';

  export let is_menu_available = false;

  onMount(() => {
    isMenuAvailable.initialize(is_menu_available);
  });
</script>
