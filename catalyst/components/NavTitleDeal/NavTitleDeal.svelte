<script lang="ts">
  import {noop} from 'lodash';
  import {onMount} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {Badge} from 'Catalyst/components/Badge';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    navTitleDealSlotsBadgeLeadingIcon,
    navTitleDealSlotsBadgeSemantic,
    navTitleDealSlotsBadgeSize,
    navTitleDealSlotsTrailingIconDensity,
    navTitleDealSlotsTrailingIconGlyph,
    navTitleDealSlotsTrailingIconSize,
  } from 'Catalyst/tokens/output/navigation/nav-title-deal';
  import {type NavTitleDealProps, navTitleDealTvProps} from '.';

  type $$Props = NavTitleDealProps;

  export let badge: NavTitleDealProps['badge'] = 'Label';
  export let badgeSemantic: NavTitleDealProps['badgeSemantic'] =
    navTitleDealSlotsBadgeSemantic;
  export let companyName: NavTitleDealProps['companyName'] = 'Company Name';
  export let dealName: NavTitleDealProps['dealName'] = 'Deal Name';
  export let isTrigger: NavTitleDealProps['isTrigger'] = false;
  export let onClick: NavTitleDealProps['onClick'] = noop;

  let element: HTMLElement = null;

  $: navTitleDealTvSlots = navTitleDealTvProps();

  $: klass = $$restProps.class;

  $: isButton = onClick !== noop;

  $: isClickable = isButton || isTrigger;

  onMount(() => {
    if (element && isButton) {
      element.addEventListener('click', onClick);
    }
  });
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<svelte:element
  this={isClickable ? 'button' : 'div'}
  bind:this={element}
  {...$$restProps}
  class={cn(
    navTitleDealTvSlots.base(),
    isClickable &&
      `
      hover:bg-[--nav-title-deal-variants-trailing-icon-true-surface-hover]
      active:bg-[--nav-title-deal-variants-trailing-icon-true-surface-active]
    `,
    'w-max',
    klass
  )}
  on:change
  on:keydown
  on:keyup
  on:mouseenter
  on:mouseleave
  on:touchcancel
  on:touchend
  on:touchstart
>
  <span class={navTitleDealTvSlots.dealName()}>
    <span>{dealName}</span>
  </span>
  <span class={navTitleDealTvSlots.companyNameWrapper()}>
    <span class={navTitleDealTvSlots.companyName()}>
      <span>By {companyName}</span>
    </span>
  </span>
  <Badge
    label={badge}
    leadingIcon={!!JSON.parse(navTitleDealSlotsBadgeLeadingIcon)}
    semantic={badgeSemantic}
    size={navTitleDealSlotsBadgeSize}
  />
  {#if isClickable}
    <Icon
      class={navTitleDealTvSlots.trailingIcon()}
      density={navTitleDealSlotsTrailingIconDensity}
      name={navTitleDealSlotsTrailingIconGlyph}
      size={navTitleDealSlotsTrailingIconSize}
    />
  {/if}
</svelte:element>
