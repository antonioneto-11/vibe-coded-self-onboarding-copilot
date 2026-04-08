<script lang="ts">
  import {isEmpty} from 'lodash';
  import {cn} from 'Catalyst/cn';
  import {Badge} from 'Catalyst/components/Badge';
  import {Icon} from 'Catalyst/components/Icon';
  import {type SidebarItemProps, sidebarItemTvProps} from '.';
  import {
    sidebarItemSlotsBadgeLeadingIcon,
    sidebarItemSlotsBadgeSemantic,
    sidebarItemSlotsBadgeSize,
    sidebarItemSlotsLeadingIconDensity,
    sidebarItemSlotsLeadingIconSize,
    sidebarItemVariantsStyleStickyLeadingIconDensity,
    sidebarItemVariantsStyleStickyLeadingIconSize,
    sidebarItemVariantsStyleStickyLeadingIconGlyph,
    sidebarItemSlotsTrailingIconDensity,
    sidebarItemSlotsTrailingIconSize,
  } from 'Catalyst/tokens/output/sidebar/sidebar-item';

  type $$Props = SidebarItemProps;

  export let badge: SidebarItemProps['badge'] = '';
  export let collapse: SidebarItemProps['collapse'] = false;
  export let href: SidebarItemProps['href'] = '';
  export let icon: SidebarItemProps['icon'] = '';
  export let trailingIcon: SidebarItemProps['trailingIcon'] = '';
  export let label: SidebarItemProps['label'] = 'Label';
  export let selected: SidebarItemProps['selected'] =
    sidebarItemTvProps.defaultVariants.selected;
  export let style: SidebarItemProps['style'] =
    sidebarItemTvProps.defaultVariants.style;

  $: sidebarItemTvSlots = sidebarItemTvProps({selected, style});

  $: klass = $$restProps.class;
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<svelte:element
  this={href ? 'a' : 'button'}
  {...$$restProps}
  class={cn(
    sidebarItemTvSlots.base(),
    collapse
      ? 'px-[--sidebar-item-variants-collapse-true-base-px]'
      : 'w-[--sidebar-item-slots-base-width]',
    klass
  )}
  href={isEmpty(href) ? '' : href}
  data-testid="sidebar-item-base"
  on:click
>
  {#if style === 'sticky'}
    <Icon
      class={sidebarItemTvSlots.icon()}
      density={sidebarItemVariantsStyleStickyLeadingIconDensity}
      name={sidebarItemVariantsStyleStickyLeadingIconGlyph}
      size={sidebarItemVariantsStyleStickyLeadingIconSize}
    />
  {:else if icon}
    <Icon
      class={sidebarItemTvSlots.icon()}
      density={sidebarItemSlotsLeadingIconDensity}
      name={icon}
      size={sidebarItemSlotsLeadingIconSize}
    />
  {/if}
  {#if !collapse}
    <span
      class={cn(sidebarItemTvSlots.label())}
      data-testid={`sidebar-item-label-${label}`}
    >
      <span>{label}</span>
    </span>
    {#if badge}
      <Badge
        label={badge}
        leadingIcon={!!JSON.parse(sidebarItemSlotsBadgeLeadingIcon)}
        semantic={sidebarItemSlotsBadgeSemantic}
        size={sidebarItemSlotsBadgeSize}
      />
    {/if}
    {#if trailingIcon}
      <Icon
        class={sidebarItemTvSlots.trailingIcon()}
        density={sidebarItemSlotsTrailingIconDensity}
        name={trailingIcon}
        size={sidebarItemSlotsTrailingIconSize}
      />
    {/if}
  {/if}
</svelte:element>
