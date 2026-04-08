<script lang="ts">
  import {MediaCell} from 'Catalyst/components/Table/CellComponents/MediaCell';
  import {Badge} from 'Catalyst/components/Badge';
  import {BadgeColor} from 'Catalyst/components/Badge';

  export let name: string;
  export let mediaUrl: string;
  export let isWinner: boolean;
  export let disablePreview: boolean = false;
</script>

<div class="flex items-center gap-2">
  <MediaCell {mediaUrl} campaignName={name} {disablePreview} />
  <span class="truncate min-w-0 flex-1">{name}</span>
  {#if isWinner}
    <Badge label="Winner" semantic={BadgeColor.SUCCESS} />
  {/if}
</div>
