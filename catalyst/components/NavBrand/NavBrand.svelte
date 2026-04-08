<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type NavBrandProps, navBrandTvProps} from '.';
  import Logotype from './Logotype.svelte';
  import Logomark from './Logomark.svelte';

  export let collapse: NavBrandProps['collapse'] = false;

  $: navBrandTvSlots = navBrandTvProps();

  $: klass = $$restProps.class;
</script>

{#if collapse}
  <div class={cn(navBrandTvSlots.logomark(), klass)}>
    <Logomark />
  </div>
{:else}
  <div class={cn(navBrandTvSlots.logotype(), klass)}>
    <Logotype />
  </div>
{/if}
