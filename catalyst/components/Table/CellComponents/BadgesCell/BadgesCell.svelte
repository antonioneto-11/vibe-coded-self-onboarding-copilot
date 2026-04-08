<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {badgesCellTvProps} from './index';
  import {
    tableBodyCellProfileSlotsBadgeSize,
    tableBodyCellProfileSlotsBadgeLeadingIcon,
  } from 'Catalyst/tokens/output/table/table-body-cell-profile';
  import {BadgeColor} from 'Catalyst/components/Badge';
  import {parseStringToBoolean} from 'Utility/commons/parseStringToBoolean';

  export let badges: string[];
  export let semantic: BadgeColor = BadgeColor.INFO;

  const badgesCellTvSlots = badgesCellTvProps();
</script>

<div class={badgesCellTvSlots.base()} data-testid="badges-container">
  {#each badges as badge}
    <Badge
      label={badge}
      size={tableBodyCellProfileSlotsBadgeSize}
      leadingIcon={parseStringToBoolean(
        tableBodyCellProfileSlotsBadgeLeadingIcon
      )}
      {semantic}
    />
  {/each}
</div>
