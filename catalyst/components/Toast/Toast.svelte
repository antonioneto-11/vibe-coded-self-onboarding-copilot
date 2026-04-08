<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import type {ToastProps} from '.';
  import {toastTvProps} from '.';
  import {
    toastSlotsIconDensity,
    toastSlotsIconSize,
    toastSlotsPrimaryButtonStyle,
    toastSlotsSecondaryButtonStyle,
    toastSlotsPrimaryButtonSize,
    toastSlotsSecondaryButtonSize,
    toastSlotsCloseButtonSize,
    toastSlotsCloseButtonGlyph,
    toastVariantsSemanticNeutralIconGlyph,
  } from 'Catalyst/tokens/output/toast';

  export let title: string;
  export let leadingIcon: ToastProps['leadingIcon'] =
    toastVariantsSemanticNeutralIconGlyph;
  export let enableClose: ToastProps['enableClose'] = true;
  export let primaryActionLabel: ToastProps['primaryActionLabel'] = '';
  export let secondaryActionLabel: ToastProps['secondaryActionLabel'] = '';
  export let style: ToastProps['style'] = toastTvProps.defaultVariants.style;
  export let semantic: ToastProps['semantic'] =
    toastTvProps.defaultVariants.semantic;

  const dispatch = createEventDispatcher();

  const onPrimaryActionClick = () => {
    dispatch('primaryAction');
  };

  const onSecondaryActionClick = () => {
    dispatch('secondaryAction');
  };

  const onCloseClick = () => {
    dispatch('close');
  };

  $: hasSlot = $$slots.default;

  $: toastTvSlots = toastTvProps({
    style: style,
    semantic: semantic,
    hasSlot: hasSlot,
  });

  $: klass = $$restProps.class;
</script>

<div class={cn(toastTvSlots.base(), klass)} data-testid="toast-container">
  <div class={toastTvSlots.innerWrapper()}>
    <div class={toastTvSlots.header()}>
      {#if leadingIcon}
        <Icon
          class={toastTvSlots.icon()}
          name={leadingIcon}
          density={toastSlotsIconDensity}
          size={toastSlotsIconSize}
        />
      {/if}
      <h4 class={toastTvSlots.title()} data-testid="toast-title">
        {title}
      </h4>
    </div>
    <div>
      {#if $$slots.default}
        <div class={toastTvSlots.message()} data-testid="toast-message">
          <slot />
        </div>
      {/if}
      <div class={toastTvSlots.actions()}>
        {#if primaryActionLabel}
          <Button
            label={primaryActionLabel}
            style={toastSlotsPrimaryButtonStyle}
            size={toastSlotsPrimaryButtonSize}
            on:click={onPrimaryActionClick}
            data-testid="primary-action-button"
          />
        {/if}
        {#if secondaryActionLabel}
          <Button
            label={secondaryActionLabel}
            style={toastSlotsSecondaryButtonStyle}
            size={toastSlotsSecondaryButtonSize}
            on:click={onSecondaryActionClick}
            data-testid="secondary-action-button"
          />
        {/if}
      </div>
    </div>
  </div>
  <div class:invisible={!enableClose} data-testid="close-button-container">
    <IconButton
      class={toastTvSlots.closeIcon()}
      icon={getIcon(toastSlotsCloseButtonGlyph)}
      size={toastSlotsCloseButtonSize}
      on:click={onCloseClick}
      data-testid="close-button"
    />
  </div>
</div>
