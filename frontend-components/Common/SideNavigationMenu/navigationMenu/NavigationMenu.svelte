<script lang="ts">
  import NavigationItem from './localComponents/NavigationItem.svelte';
  import {navigationMenuStore} from './navigationMenuStore';

  $: menu = $navigationMenuStore;
</script>

{#each menu as props}
  <NavigationItem {...props} />
{/each}
