<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Button} from 'Catalyst/components/Button';
  import {
    floatingFormActionsSlotsPrimaryActionTrailingIcon,
    floatingFormActionsSlotsPrimaryActionLeadingIcon,
    floatingFormActionsSlotsSecondaryActionTrailingIcon,
    floatingFormActionsSlotsSecondaryActionLeadingIcon,
    floatingFormActionsSlotsPrimaryActionStyle,
    floatingFormActionsSlotsPrimaryActionSize,
    floatingFormActionsSlotsSecondaryActionStyle,
    floatingFormActionsSlotsSecondaryActionSize,
  } from 'Catalyst/tokens/output/floating-form-actions';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {createEventDispatcher} from 'svelte';
  import type {FloatingFormActionsProps} from '.';
  import {floatingFormActionsTvProps} from '.';

  export let primaryLabel: FloatingFormActionsProps['primaryLabel'] = 'Label';
  export let secondaryLabel: FloatingFormActionsProps['secondaryLabel'] =
    'Label';
  export let secondaryAction: FloatingFormActionsProps['secondaryAction'] = false;
  export let primaryType: FloatingFormActionsProps['primaryType'] = 'submit';
  export let formId: FloatingFormActionsProps['formId'] = null;
  export let disabled: boolean = false;

  const dispatch = createEventDispatcher();

  const primaryTrailingIcon = getIcon(
    floatingFormActionsSlotsPrimaryActionTrailingIcon
  );
  const primaryLeadingIcon = getIcon(
    floatingFormActionsSlotsPrimaryActionLeadingIcon
  );

  const secondaryTrailingIcon = getIcon(
    floatingFormActionsSlotsSecondaryActionTrailingIcon
  );
  const secondaryLeadingIcon = getIcon(
    floatingFormActionsSlotsSecondaryActionLeadingIcon
  );

  $: floatingFormActionsProps = floatingFormActionsTvProps();
  $: klass = $$restProps.class;
  $: hasSlotContent = $$slots.default;
</script>

<div
  class={cn(
    floatingFormActionsProps.base(),
    'floating-form-actions-base',
    klass
  )}
  data-testid="floating-form-actions-base"
>
  <div class={cn(floatingFormActionsProps.container())}>
    {#if hasSlotContent}
      <slot />
    {:else}
      {#if secondaryAction}
        <Button
          data-name="secondary-action-button"
          class={cn(floatingFormActionsProps.secondaryAction())}
          style={floatingFormActionsSlotsSecondaryActionStyle}
          size={floatingFormActionsSlotsSecondaryActionSize}
          trailingIcon={secondaryTrailingIcon}
          leadingIcon={secondaryLeadingIcon}
          label={secondaryLabel}
          on:click={() => dispatch('secondary-action')}
          data-testid="floating-form-actions-secondary-button"
        />
      {/if}
      <Button
        data-name="primary-action-button"
        class={cn(floatingFormActionsProps.primaryAction())}
        style={floatingFormActionsSlotsPrimaryActionStyle}
        size={floatingFormActionsSlotsPrimaryActionSize}
        trailingIcon={primaryTrailingIcon}
        leadingIcon={primaryLeadingIcon}
        label={primaryLabel}
        on:click={() => dispatch('primary-action')}
        data-testid="floating-form-actions-primary-button"
        type={primaryType}
        form={formId}
        bind:disabled
      />
    {/if}
  </div>
</div>
