<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Badge} from 'Catalyst/components/Badge';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    navTitleDefaultSlotsBadgeLeadingIcon,
    navTitleDefaultSlotsBadgeSemantic,
    navTitleDefaultSlotsBadgeSize,
    navTitleDefaultSlotsIconDensity,
    navTitleDefaultSlotsIconSize,
  } from 'Catalyst/tokens/output/navigation/nav-title-default';
  import {type NavTitleDefaultProps, navTitleDefaultTvProps} from '.';

  type $$Props = NavTitleDefaultProps;

  export let badge: NavTitleDefaultProps['badge'] = '';
  export let badgeSemantic: NavTitleDefaultProps['badgeSemantic'] =
    navTitleDefaultSlotsBadgeSemantic;
  export let icon: NavTitleDefaultProps['icon'] = 'local_fire_department';
  export let label: NavTitleDefaultProps['label'] = 'Label';
  export let showDefaultSlotsIcon: NavTitleDefaultProps['showDefaultSlotsIcon'] = true;
  export let showDotIcon: NavTitleDefaultProps['showDotIcon'] = false;

  $: navTitleDefaultTvSlots = navTitleDefaultTvProps();

  $: klass = $$restProps.class;
</script>

<div
  {...$$restProps}
  class={cn(navTitleDefaultTvSlots.base(), klass)}
  data-testid="nav-title-default"
>
  {#if showDefaultSlotsIcon}
    <Icon
      class={navTitleDefaultTvSlots.icon()}
      density={navTitleDefaultSlotsIconDensity}
      name={icon}
      size={navTitleDefaultSlotsIconSize}
    />
  {/if}
  {#if label}
    <span
      class={navTitleDefaultTvSlots.label()}
      data-testid="nav-title-default-label"
    >
      <span>{label}</span>
    </span>
  {/if}
  {#if badge}
    <Badge
      label={badge}
      leadingIcon={!!JSON.parse(navTitleDefaultSlotsBadgeLeadingIcon) ||
        showDotIcon}
      semantic={badgeSemantic}
      size={navTitleDefaultSlotsBadgeSize}
    />
  {/if}
</div>
