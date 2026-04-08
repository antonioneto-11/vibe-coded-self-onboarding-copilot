<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import type {WarningResponse} from 'Types/warning';

  export let warnings: WarningResponse = [];
</script>

<CatalystApp>
  {#if warnings.length > 0}
    {#each warnings as warning}
      <div class="mx-1 mb-4" data-testid={`warning-${warning.type}`}>
        <SectionNotice semantic="warning" title={warning.title}>
          {@html warning.message}
        </SectionNotice>
      </div>
    {/each}
  {/if}
</CatalystApp>
