<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {ExportType} from 'Types/Exports/Export/types';

  export let status: ExportType;
  export let title: string = '';
  export let link: string = '';
</script>

<CatalystApp>
  {#if status === ExportType.Complete}
    <a
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      {title}
      data-testid="download-export-button"
    >
      <Button label="Download" size="sm" style="tonal" />
    </a>
  {:else if status === ExportType.Processing}
    <i
      class="fas fa-circle-notch fa-spin fa-1x spinner-icon"
      data-testid="processing-export-icon"
    />
  {/if}
</CatalystApp>

<style lang="scss">
  .spinner-icon {
    margin-right: 2.5rem;
    color: #2aa298;
  }
</style>
