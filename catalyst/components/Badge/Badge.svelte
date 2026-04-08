<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Icon, type IconTVProps} from 'Catalyst/components/Icon';
  import {
    badgeSlotsCloseIconDensity,
    badgeSlotsCloseIconGlyph,
    badgeSlotsLeadingIconDensity,
    badgeSlotsLeadingIconGlyph,
    badgeVariantsSize20dpLeadingIconSize,
    badgeVariantsSize20dpCloseIconSize,
    badgeVariantsSize24dpLeadingIconSize,
    badgeVariantsSize24dpCloseIconSize,
    badgeVariantsSize32dpLeadingIconSize,
    badgeVariantsSize32dpCloseIconSize,
    badgeVariantsSize40dpLeadingIconSize,
    badgeVariantsSize40dpCloseIconSize,
    badgeVariantsSize20dpLeadingEmojiTypography,
    badgeVariantsSize24dpLeadingEmojiTypography,
    badgeVariantsSize32dpLeadingEmojiTypography,
    badgeVariantsSize40dpLeadingEmojiTypography,
  } from 'Catalyst/tokens/output/badge';
  import {noop} from 'lodash';
  import {type BadgeProps, badgeTvProps} from '.';

  type $$Props = BadgeProps;

  export let label: BadgeProps['label'] = 'Label';
  export let leadingIcon: BadgeProps['leadingIcon'] = false;
  export let semantic: BadgeProps['semantic'] =
    badgeTvProps.defaultVariants.semantic;
  export let size: BadgeProps['size'] = badgeTvProps.defaultVariants.size;
  export let onClose: BadgeProps['onClose'] = noop;
  export let leadingEmojiGlyph: BadgeProps['leadingEmojiGlyph'] = '';
  export let customLeadingIconGlyph: BadgeProps['customLeadingIconGlyph'] =
    null;
  export let trailingIcon: BadgeProps['trailingIcon'] = undefined;
  export let ping: BadgeProps['ping'] = false;
  export let leadingIconProps: BadgeProps['leadingIconProps'] = undefined;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let actualSize: any;
  let leadingIconSize: IconTVProps['size'];
  let closeIconSize: IconTVProps['size'];
  let leadingEmojiTypography: string;

  $: switch (size) {
    case 'xs':
      actualSize = '20dp';
      break;
    case 'sm':
      actualSize = '24dp';
      break;
    case 'md':
      actualSize = '32dp';
      break;
    case 'lg':
      actualSize = '40dp';
      break;
    default:
      actualSize = size;
      break;
  }

  $: switch (actualSize) {
    case '20dp':
      leadingIconSize = badgeVariantsSize20dpLeadingIconSize;
      closeIconSize = badgeVariantsSize20dpCloseIconSize;
      leadingEmojiTypography = badgeVariantsSize20dpLeadingEmojiTypography;
      break;
    case '24dp':
      leadingIconSize = badgeVariantsSize24dpLeadingIconSize;
      closeIconSize = badgeVariantsSize24dpCloseIconSize;
      leadingEmojiTypography = badgeVariantsSize24dpLeadingEmojiTypography;
      break;
    case '32dp':
      leadingIconSize = badgeVariantsSize32dpLeadingIconSize;
      closeIconSize = badgeVariantsSize32dpCloseIconSize;
      leadingEmojiTypography = badgeVariantsSize32dpLeadingEmojiTypography;
      break;
    case '40dp':
      leadingIconSize = badgeVariantsSize40dpLeadingIconSize;
      closeIconSize = badgeVariantsSize40dpCloseIconSize;
      leadingEmojiTypography = badgeVariantsSize40dpLeadingEmojiTypography;
      break;
    default:
      // Fallback to 24dp sizes for any unknown variants
      leadingIconSize = badgeVariantsSize24dpLeadingIconSize;
      closeIconSize = badgeVariantsSize24dpCloseIconSize;
      leadingEmojiTypography = badgeVariantsSize24dpLeadingEmojiTypography;
      break;
  }

  $: badgeTvSlots = badgeTvProps({size: actualSize, semantic});

  $: klass = $$restProps.class;
</script>

<span
  class={cn(
    'inline-flex items-center justify-center relative',
    badgeTvSlots.base(),
    klass
  )}
  data-testid="badge-component"
>
  {#if !!leadingEmojiGlyph}
    <span
      class={badgeTvSlots.leadingEmoji()}
      style="font: {leadingEmojiTypography}">{leadingEmojiGlyph}</span
    >
  {/if}
  {#if leadingIcon}
    <Icon
      class={badgeTvSlots.leadingIcon()}
      density={badgeSlotsLeadingIconDensity}
      filled
      name={customLeadingIconGlyph || badgeSlotsLeadingIconGlyph}
      size={leadingIconSize}
      {...leadingIconProps}
    />
  {/if}
  <span class={badgeTvSlots.label()}>
    {#if $$slots.default}
      <slot />
    {:else}
      {label}
    {/if}
  </span>
  {#if trailingIcon === true || (trailingIcon === undefined && onClose !== noop)}
    <button
      class="leading-[0]"
      type="button"
      on:click={onClose}
      data-testid="badge-close-button"
    >
      <Icon
        class={badgeTvSlots.closeIcon()}
        density={badgeSlotsCloseIconDensity}
        filled
        name={badgeSlotsCloseIconGlyph}
        size={closeIconSize}
      />
    </button>
  {/if}
  {#if ping}
    <div class={badgeTvSlots.ping()}>
      <span class={badgeTvSlots.pingIndicatorOutline()} />
      <span class={badgeTvSlots.pingIndicator()} />
    </div>
  {/if}
</span>
