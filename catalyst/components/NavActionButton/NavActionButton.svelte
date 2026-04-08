<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Button} from 'Catalyst/components/Button';
  import {
    navActionButtonSlotsButtonLeadingIconGlyph,
    navActionButtonSlotsButtonTraillingIconGlyph,
  } from 'Catalyst/tokens/output/navigation/nav-action-button';
  import {type NavActionButtonProps, navActionButtonTvProps} from '.';

  type $$Props = NavActionButtonProps;

  export let collapse: NavActionButtonProps['collapse'] = false;
  export let label: NavActionButtonProps['label'] = 'Add';

  $: navActionButtonTvSlots = navActionButtonTvProps();

  $: klass = $$restProps.class;
</script>

<div>
  <Button
    {...$$restProps}
    class={cn(
      navActionButtonTvSlots.base(),
      collapse &&
        'px-[--nav-action-button-variants-collapse-true-button-px] py-[--nav-action-button-variants-collapse-true-button-py]',
      klass
    )}
    label={collapse ? '' : label}
    leadingIcon={navActionButtonSlotsButtonLeadingIconGlyph}
    trailingIcon={collapse ? '' : navActionButtonSlotsButtonTraillingIconGlyph}
    data-testid="nav-action-button"
    on:change
    on:click
    on:keydown
    on:keyup
    on:mouseenter
    on:mouseleave
    on:touchcancel
    on:touchend
    on:touchstart
  />

  <slot />
</div>
