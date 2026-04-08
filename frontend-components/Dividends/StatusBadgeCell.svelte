<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import type {BadgeConfig} from 'Utility/dividends/formatting';

  export let config: BadgeConfig;
  export let fallback: string = '';
</script>

{#if config}
  <Badge label={config.label} semantic={config.semantic} size="20dp" />
{:else if fallback}
  {fallback}
{/if}
