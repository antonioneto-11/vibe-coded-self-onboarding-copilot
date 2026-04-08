<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    navCollapseButtonSlotsIconDensity,
    navCollapseButtonSlotsIconGlyph,
    navCollapseButtonSlotsIconSize,
    navCollapseButtonVariantsCollapseTrueIconGlyph,
  } from 'Catalyst/tokens/output/navigation/nav-collapse-button';
  import {type NavCollapseButtonProps, navCollapseButtonTvProps} from '.';

  type $$Props = NavCollapseButtonProps;

  export let collapse: NavCollapseButtonProps['collapse'] = false;

  $: navCollapseButtonTvSlots = navCollapseButtonTvProps();

  $: klass = $$restProps.class;
</script>

<button
  {...$$restProps}
  class={cn(navCollapseButtonTvSlots.base(), klass)}
  on:change
  on:click
  on:keydown
  on:keyup
  on:mouseenter
  on:mouseleave
  on:touchcancel
  on:touchend
  on:touchstart
>
  <Icon
    density={navCollapseButtonSlotsIconDensity}
    name={collapse
      ? navCollapseButtonVariantsCollapseTrueIconGlyph
      : navCollapseButtonSlotsIconGlyph}
    size={navCollapseButtonSlotsIconSize}
  />
</button>
