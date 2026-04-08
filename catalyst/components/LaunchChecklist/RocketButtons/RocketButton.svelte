<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {
    rocketButtonSlotsLeadingIconGlyph,
    rocketButtonSlotsLeadingIconDensity,
    rocketButtonSlotsLeadingIconSize,
  } from 'Catalyst/tokens/output/launch-checklist/rocket-button';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {Icon} from 'Catalyst/components/Icon';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {
    type RocketButtonTvProps,
    type RocketButtonProps,
    rocketButtonTvProps,
  } from '.';

  export let label: RocketButtonProps['label'] = 'Label';
  export let topConnector: RocketButtonProps['topConnector'] = true;
  export let active: RocketButtonTvProps['active'] =
    rocketButtonTvProps.defaultVariants.active;
  export let disabled: RocketButtonTvProps['disabled'] =
    rocketButtonTvProps.defaultVariants.disabled;

  const dispatch = createEventDispatcher();
  const pendingLeadingIcon = getIcon(rocketButtonSlotsLeadingIconGlyph);

  const handleRocketSelect = () => {
    if (disabled) return;

    dispatch('finish');
  };

  const disabledClass =
    'text-[--rocket-button-variants-checked-true-leading-icon-color-disabled]';

  $: rocketButtonProps = rocketButtonTvProps({disabled, active});
  $: klass = $$restProps.class;
</script>

<div
  class={cn(rocketButtonProps.base(), klass)}
  data-testid="rocket-button-base"
  use:accessibilityClick={handleRocketSelect}
>
  <div
    class={rocketButtonProps.container()}
    data-testid="rocket-button-container"
  >
    <div
      class={cn(
        rocketButtonProps.leadingIconWrapper(),
        topConnector && rocketButtonProps.connectorTop(),
        disabled && disabledClass,
        klass
      )}
      data-testid="rocket-button-icon-wrapper"
    >
      <Icon
        name={pendingLeadingIcon}
        density={rocketButtonSlotsLeadingIconDensity}
        size={rocketButtonSlotsLeadingIconSize}
      />
    </div>
    <span class={rocketButtonProps.label()} data-testid="rocket-button-label"
      >{label}</span
    >
  </div>
</div>
