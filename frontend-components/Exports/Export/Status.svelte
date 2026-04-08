<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Badge} from 'Catalyst/components/Badge';
  import {ExportType} from 'Types/Exports/Export/types';

  export let status: ExportType;
</script>

<CatalystApp>
  {#if status === ExportType.Complete}
    <Badge semantic="brand" size="sm" label="Complete" />
  {:else if status === ExportType.Processing}
    <Badge semantic="warning" size="sm" label="Processing" />
  {:else if status === ExportType.Failed}
    <Badge semantic="error" size="sm" label="Failed" />
  {/if}
</CatalystApp>
