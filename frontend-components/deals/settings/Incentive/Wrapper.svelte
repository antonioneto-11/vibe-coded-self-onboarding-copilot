<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
</script>

{#if $newStyleStore}
  <CatalystApp>
    <slot />
  </CatalystApp>
{:else}
  <slot />
{/if}
