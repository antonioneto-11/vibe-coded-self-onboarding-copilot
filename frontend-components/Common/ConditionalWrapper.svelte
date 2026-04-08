<script lang="ts">
  import type {SvelteComponent} from 'svelte';

  export let condition: boolean;
  export let wrapper: typeof SvelteComponent;
</script>

{#if condition}
  <svelte:component this={wrapper}>
    <slot />
  </svelte:component>
{:else}
  <slot />
{/if}
