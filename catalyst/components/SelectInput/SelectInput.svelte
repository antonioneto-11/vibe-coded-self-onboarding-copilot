<script lang="ts">
  import {
    selectInputVariantsStateFocusTrailingIconGlyph,
    selectInputSlotsTraillingIconDensity,
    selectInputSlotsTraillingIconGlyph,
  } from 'Catalyst/tokens/output/select-input';
  import type {Option, SelectInputProps} from '.';
  import {selectInputTvProps} from '.';
  import {createSelect, createSync, melt} from '@melt-ui/svelte';
  import Icon from '../Icon/Icon.svelte';
  import {cn} from 'Catalyst/cn';
  import {uid} from 'uid';
  import {menuTvProps} from '../Menu';
  import {menuItemDefaultTvProps} from '../MenuItemDefault';
  import {createEventDispatcher} from 'svelte';
  import {tick} from 'svelte';
  import type {IconProps} from 'Catalyst/components/Icon';
  import {getContext} from 'svelte';
  import type {CatalystConfig} from 'Catalyst/components/ThemeContext';
  import type {Writable} from 'svelte/store';

  type $$Props = SelectInputProps;
  $: klass = $$restProps.class;

  // rootElement can be undefined as melt ui handles rootElement in createSelect.
  export let rootElement: HTMLElement = undefined;
  export let id: SelectInputProps['id'] = uid();
  export let name: SelectInputProps['name'] = '';
  export let disabled: SelectInputProps['disabled'] = false;
  export let invalid: SelectInputProps['invalid'] = false;
  export let labelText: string = '';
  export let placeholder: string = '';
  export let value: Option | null = null;
  export let options: Option[] = [];
  export let overflowPadding: SelectInputProps['overflowPadding'] = {};
  export let sameWidth: SelectInputProps['sameWidth'] = true;

  export let labelTestId: SelectInputProps['labelTestId'] =
    'select-input-label';
  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');
  export let size: SelectInputProps['size'] =
    $catalystConfig?.defaultVariants?.size;
  export let style: SelectInputProps['style'] = $catalystConfig?.defaultVariants
    ?.style as SelectInputProps['style'];

  let hiddenInput: HTMLInputElement = null;

  $: baseSelectTvSlots = selectInputTvProps({
    disabled,
    floating: !!value?.value || $open,
    invalid: !!invalid,
    size,
    style,
  });

  const getIconSize = (addressInputSize: string): IconProps['size'] => {
    const sizeMap: Record<string, IconProps['size']> = {
      '40dp': '20dp',
      '56dp': '24dp',
    };
    return sizeMap[addressInputSize] || '20dp';
  };

  $: iconSize = getIconSize(size);

  const menuTvSlots = menuTvProps({style: 'default'});
  const menuItemDefaultTvSlots = menuItemDefaultTvProps();

  const dispatch = createEventDispatcher<{
    select: Option;
  }>();

  const toggleContent = (state: boolean): void => {
    if (disabled || $open === state) return;

    $open = state;
  };

  const {
    elements: {trigger, menu, option, label},
    states: {selectedLabel, open, highlighted},
    ids,
    options: selectOptions,
  } = createSelect({
    portal: null,
    forceVisible: true,
    preventScroll: false,
    disabled,
    ids: {
      label: `label-${id}`,
      trigger: id,
      menu: `menu-${id}`,
    },
    defaultSelected: value,
    positioning: {
      placement: 'bottom',
      fitViewport: true,
      sameWidth,
      // @ts-expect-error melt-ui's typing of the float-ui api is inaccurate.
      overflowPadding,
    },
    onSelectedChange: ({next}) => {
      value = next;
      tick().then(() => hiddenInput?.dispatchEvent(new Event('change')));
      dispatch('select', next);
      return next;
    },
    rootElement,
  });

  const sync = createSync(selectOptions);
  $: sync.disabled(disabled, value => (disabled = value));
  $: hiddenInputValue = value ? value.value : '';

  $: textContent = '';

  $: if (value?.label) {
    textContent = value.label;
  } else if ($open && !value?.label && placeholder) {
    textContent = placeholder;
  } else if (!$open && !labelText && placeholder) {
    textContent = placeholder;
  } else {
    textContent = '';
  }
</script>

<div
  class={cn(
    baseSelectTvSlots.base(),
    baseSelectTvSlots.container(),
    klass,
    size
  )}
  bind:this={rootElement}
  data-testid={`select-input-${id}`}
>
  <!-- svelte-ignore a11y-label-has-associated-control - $label contains the 'for' attribute -->
  <slot name="trigger" triggerProps={$trigger} open={$open}>
    <div class={baseSelectTvSlots.inputWrapper()}>
      <div class="flex-1 w-full">
        <label
          class={baseSelectTvSlots.label()}
          use:melt={$label}
          id={ids.label.get()}
        >
          {labelText}
        </label>

        <button
          use:melt={$trigger}
          aria-label={labelText}
          data-testid={`${id}-trigger`}
          class={baseSelectTvSlots.input()}
          id={ids.trigger.get()}
        >
          <span
            data-testid={labelTestId}
            class={value?.label
              ? baseSelectTvSlots.selectedOption()
              : baseSelectTvSlots.placeholder()}
          >
            {textContent}
          </span>
          <span
            class={baseSelectTvSlots.trailingIconWrapper()}
            data-testid="trailing-icon-wrapper"
          >
            <Icon
              class={baseSelectTvSlots.trailingIcon()}
              name={$open
                ? selectInputVariantsStateFocusTrailingIconGlyph
                : selectInputSlotsTraillingIconGlyph}
              density={selectInputSlotsTraillingIconDensity}
              size={iconSize}
            />
          </span>
        </button>
      </div>
    </div>
  </slot>

  {#if $open && options.length > 0}
    <div
      class={cn(menuTvSlots.base(), baseSelectTvSlots.menuWrapper())}
      use:melt={$menu}
      id={ids.menu.get()}
    >
      <ul
        class={baseSelectTvSlots.options()}
        data-highlighted-value={$highlighted?.value}
      >
        {#each options as { label, value, description }}
          <li use:melt={$option({value, label})}>
            <div
              class={cn(
                menuItemDefaultTvSlots.base(),
                baseSelectTvSlots.option(),
                $selectedLabel === label ? baseSelectTvSlots.selected() : '',
                $highlighted?.value === value
                  ? 'bg-[--menu-item-default-slots-base-hover]'
                  : ''
              )}
            >
              <div>
                <div>
                  <span>{label}</span>
                  {#if description}
                    <div
                      class={baseSelectTvSlots.description()}
                      data-description="select-input-description"
                    >
                      {description}
                    </div>
                  {/if}
                </div>
              </div>
            </div>
          </li>
        {/each}
        <slot name="separator" />
        <slot name="extra-item" clickCallback={() => toggleContent(false)} />
      </ul>
    </div>
  {/if}
</div>

<input
  type="text"
  bind:value={hiddenInputValue}
  hidden
  {name}
  bind:this={hiddenInput}
/>
