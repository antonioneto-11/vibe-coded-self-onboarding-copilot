<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {
    sectionStepSlotsLeadingIconGlyph,
    sectionStepVariantsCheckedTrueLeadingIconGlyph,
    sectionStepSlotsLeadingIconDensity,
    sectionStepSlotsLeadingIconSize,
  } from 'Catalyst/tokens/output/launch-checklist/section-step';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {Icon} from 'Catalyst/components/Icon';
  import type {SectionStepProps, SectionStepTvProps} from '.';
  import {sectionStepTvProps} from '.';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let label: SectionStepProps['label'] = 'Label';
  export let target: SectionStepProps['target'] = '';
  export let selected: SectionStepTvProps['selected'] =
    sectionStepTvProps.defaultVariants.selected;
  export let completed: SectionStepTvProps['completed'] =
    sectionStepTvProps.defaultVariants.completed;
  export let disabled: SectionStepTvProps['disabled'] =
    sectionStepTvProps.defaultVariants.disabled;

  const dispatch = createEventDispatcher();

  const defaultLeadingIcon = getIcon(sectionStepSlotsLeadingIconGlyph);
  const checkedLeadingIcon = getIcon(
    sectionStepVariantsCheckedTrueLeadingIconGlyph
  );

  const handleSelect = () => {
    if (disabled) return;

    dispatch('select');
  };

  const disabledIconClass = () => {
    if (completed) {
      return 'text-[--section-step-variants-checked-true-leading-icon-color-disabled]';
    } else {
      return 'text-[--section-step-slots-leading-icon-color-disabled]';
    }
  };

  $: sectionStepProps = sectionStepTvProps({disabled, completed, selected});
  $: klass = $$restProps.class;
</script>

<a
  class={cn(sectionStepProps.base(), klass)}
  data-testid="section-step-base"
  use:accessibilityClick={() => handleSelect()}
  href={target}
>
  <div
    class={cn(
      sectionStepProps.leadingIconWrapper(),
      disabled && disabledIconClass(),
      klass
    )}
  >
    <Icon
      name={completed ? checkedLeadingIcon : defaultLeadingIcon}
      density={sectionStepSlotsLeadingIconDensity}
      size={sectionStepSlotsLeadingIconSize}
    />
  </div>
  <span
    class={cn(
      sectionStepProps.label(),
      completed &&
        disabled &&
        'text-[--section-step-variants-checked-true-label-color-disabled]',
      klass
    )}
    data-testid="section-step-label"
  >
    {label}
  </span>
</a>
