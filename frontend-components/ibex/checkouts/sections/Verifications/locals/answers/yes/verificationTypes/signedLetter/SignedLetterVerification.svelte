<script lang="ts">
  import {isSectionFinished} from '../../../../stores/isSectionFinished';
  import Finished from './states/Finished.svelte';
  import Opened from './states/Opened.svelte';

  export let onSubmit: () => void = () => {};
</script>

{#if $isSectionFinished}
  <Finished />
{:else}
  <Opened bind:onSubmit />
{/if}
