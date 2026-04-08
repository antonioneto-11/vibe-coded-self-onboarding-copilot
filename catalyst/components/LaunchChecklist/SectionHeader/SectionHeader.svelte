<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {
    sectionHeaderSlotsLeadingIconGlyph,
    sectionHeaderVariantsCheckedTrueLeadingIconGlyph,
    sectionHeaderSlotsLeadingIconDensity,
    sectionHeaderSlotsLeadingIconSize,
  } from 'Catalyst/tokens/output/launch-checklist/section-header';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {Icon} from 'Catalyst/components/Icon';
  import type {SectionHeaderProps, SectionHeaderTvProps} from '.';
  import {sectionHeaderTvProps} from '.';

  export let label: SectionHeaderProps['label'] = 'Label';
  export let topConnector: SectionHeaderProps['topConnector'] = false;
  export let bottomConnector: SectionHeaderProps['bottomConnector'] = false;
  export let count: SectionHeaderProps['count'] = 0;
  export let total: SectionHeaderProps['total'] = 0;
  export let selected: SectionHeaderTvProps['selected'] =
    sectionHeaderTvProps.defaultVariants.selected;
  export let completed: SectionHeaderTvProps['completed'] =
    sectionHeaderTvProps.defaultVariants.completed;
  export let disabled: SectionHeaderTvProps['disabled'] =
    sectionHeaderTvProps.defaultVariants.disabled;

  const pendingLeadingIcon = getIcon(sectionHeaderSlotsLeadingIconGlyph);
  const checkedLeadingIcon = getIcon(
    sectionHeaderVariantsCheckedTrueLeadingIconGlyph
  );

  const disabledClass = () => {
    if (completed) {
      return 'text-[--section-header-variants-checked-true-leading-icon-color-disabled]';
    } else {
      return 'text-[--section-header-slots-leading-icon-color-disabled]';
    }
  };

  $: sectionHeaderProps = sectionHeaderTvProps({disabled, completed, selected});
  $: klass = $$restProps.class;
</script>

<div
  class={cn(sectionHeaderProps.base(), klass)}
  data-testid="section-header-base"
>
  <div
    class={cn(
      sectionHeaderProps.leadingIconWrapper(),
      topConnector && sectionHeaderProps.connectorTop(),
      bottomConnector && sectionHeaderProps.connectorBottom(),
      disabled && disabledClass(),
      klass
    )}
  >
    <Icon
      name={completed ? checkedLeadingIcon : pendingLeadingIcon}
      class={sectionHeaderProps.icon()}
      density={sectionHeaderSlotsLeadingIconDensity}
      size={sectionHeaderSlotsLeadingIconSize}
    />
  </div>
  <span class={sectionHeaderProps.label()} data-testid="section-header-label"
    >{label}</span
  >
  <div class={sectionHeaderProps.count()} data-testid="count">
    <span class="font-semibold">{count} / {total}</span>
  </div>
</div>
