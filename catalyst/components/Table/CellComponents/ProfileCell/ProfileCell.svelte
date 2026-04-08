<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {profileCellTvProps, badgeSemantic} from './index';
  import {
    tableBodyCellProfileSlotsBadgeSize,
    tableBodyCellProfileSlotsBadgeLeadingIcon,
  } from 'Catalyst/tokens/output/table/table-body-cell-profile';

  export let name: string;
  export let badgeLabel: string;
  export let email: string;
  export let phone: string;

  const badgeLeadingIcon =
    tableBodyCellProfileSlotsBadgeLeadingIcon === 'false'
      ? false
      : tableBodyCellProfileSlotsBadgeLeadingIcon;

  const profileCellTvSlots = profileCellTvProps();
</script>

<div class={profileCellTvSlots.base()}>
  <div class={profileCellTvSlots.nameBadgeWrapper()}>
    {#if name}
      <span class={profileCellTvSlots.name()}>{name}</span>
    {/if}
    {#if badgeLabel}
      <Badge
        semantic={badgeSemantic[badgeLabel.toLowerCase()]}
        size={tableBodyCellProfileSlotsBadgeSize}
        label={badgeLabel}
        leadingIcon={badgeLeadingIcon}
      />
    {/if}
  </div>
  {#if email}
    <span class={profileCellTvSlots.email()}>{email}</span>
  {/if}
  {#if phone}
    <span class={profileCellTvSlots.phone()}>{phone}</span>
  {/if}
</div>
