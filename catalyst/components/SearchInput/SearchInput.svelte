<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    searchInputSlotsClearButtonGlyph,
    searchInputSlotsClearButtonSize,
    searchInputSlotsSearchIconGlyph,
    searchInputSlotsSearchIconSize,
  } from 'Catalyst/tokens/output/search-input';
  import {createEventDispatcher} from 'svelte';
  import {uid} from 'uid';
  import {
    searchInputTvProps,
    type SearchInputProps,
    type SearchInputTvProps,
  } from '.';

  export let id: SearchInputProps['id'] = uid();
  export let value: SearchInputProps['value'] = '';
  export let placeholder: SearchInputProps['placeholder'] = 'Search';
  export let disabled: SearchInputProps['disabled'] = false;
  export let invalid: SearchInputProps['invalid'] = false;
  export let size: SearchInputTvProps['size'] =
    searchInputTvProps.defaultVariants.size;
  export let inputTestId: SearchInputProps['inputTestId'] = `${id}-search-input`;

  const dispatch = createEventDispatcher();

  const handleClear = () => {
    value = '';
    dispatch('clear');
  };

  $: searchInputTvSlots = searchInputTvProps({
    size,
    disabled,
    invalid: !!invalid,
    showPlaceholder: true,
  });

  $: klass = $$restProps.class;
</script>

<div class={cn(searchInputTvSlots.base(), klass)}>
  <div class={searchInputTvSlots.inputWrapper()}>
    <Icon
      name={searchInputSlotsSearchIconGlyph}
      size={searchInputSlotsSearchIconSize}
      class="text-[--search-input-slots-search-icon-color]"
    />
    <div class="flex-1">
      <input
        {...$$restProps}
        {id}
        class={searchInputTvSlots.input()}
        {disabled}
        {placeholder}
        bind:value
        data-testid={inputTestId}
        on:blur
        on:click
        on:focus
        on:input
      />
    </div>

    {#if value}
      <button
        type="button"
        on:click={handleClear}
        class="text-[--search-input-slots-clear-icon-color] flex items-center justify-center hover:text-gray-600"
      >
        <Icon
          name={searchInputSlotsClearButtonGlyph}
          size={searchInputSlotsClearButtonSize}
          class="text-[--search-input-slots-clear-icon-color]"
        />
      </button>
    {/if}
  </div>
</div>
