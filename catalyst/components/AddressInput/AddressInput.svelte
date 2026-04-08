<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import {uid} from 'uid';
  import {
    createCombobox,
    melt,
    type CreateComboboxProps,
  } from '@melt-ui/svelte';
  import {type AddressInputProps, addressInputTvProps} from '.';
  import {cn} from 'Catalyst/cn';
  import {menuTvProps} from 'Catalyst/components/Menu';
  import {menuItemDefaultTvProps} from 'Catalyst/components/MenuItemDefault';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import type {IconProps} from 'Catalyst/components/Icon';
  import {Icon} from 'Catalyst/components/Icon';

  type $$Props = AddressInputProps;

  export let id: AddressInputProps['id'] = uid();
  export let placeholder: AddressInputProps['placeholder'] = 'Search Address';
  export let value: AddressInputProps['value'] = '';
  export let inputTestId: AddressInputProps['inputTestId'] = `${id}-address-input`;
  export let labelTestId: AddressInputProps['labelTestId'] =
    'address-input-label';
  export let invalid: AddressInputProps['invalid'] = false;
  export let floating: AddressInputProps['floating'] = false;
  export let disabled: AddressInputProps['disabled'] = false;
  export let autocomplete = '';
  export let size: AddressInputProps['size'] =
    addressInputTvProps.defaultVariants.size;
  export let style: AddressInputProps['style'] =
    addressInputTvProps.defaultVariants.style;

  let inputElement: HTMLInputElement = null;

  let placePredictions = [];

  const menuTvSlots = menuTvProps({style: 'default'});
  const menuItemDefaultTvSlots = menuItemDefaultTvProps();

  const dispatch = createEventDispatcher<{
    select: google.maps.GeocoderResult;
  }>();

  const onSelectedChange: CreateComboboxProps<string>['onSelectedChange'] = ({
    next,
  }) => {
    value = next.label;
    $inputValue = next.label;
    return next;
  };

  const {
    elements: {menu, input, option},
    states: {open, inputValue, highlighted, selected},
  } = createCombobox<string>({
    portal: null,
    forceVisible: true,
    preventScroll: false,
    onOutsideClick: () => {
      $inputValue = value;
    },
    onSelectedChange: onSelectedChange,
    positioning: {
      placement: 'bottom',
      fitViewport: true,
      sameWidth: true,
    },
  });

  const initMap = (): void => {
    const autocompleteService =
      new window.google.maps.places.AutocompleteService();

    const getPlacePredictions = async inputElementValue => {
      autocompleteService.getPlacePredictions(
        {
          input: inputElementValue,
          types: ['address'],
        },
        async (predictions, status) => {
          if (status !== window.google.maps.places.PlacesServiceStatus.OK) {
            placePredictions = [];
            return;
          }

          placePredictions = predictions.map(prediction => ({
            description: prediction.description,
            placeId: prediction.place_id,
          }));
        }
      );
    };

    inputElement.addEventListener('input', () => {
      getPlacePredictions(inputElement.value);
    });

    inputElement.addEventListener('focus', () => {
      $inputValue = '';
      getPlacePredictions(inputElement.value);
    });
  };

  onMount(() => {
    if (value) {
      $inputValue = value;
    }

    initMap();
  });

  $: addressInputTvSlots = addressInputTvProps({
    invalid,
    floating: floating || (!!value && !!$inputValue),
    disabled,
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

  $: if ($selected) {
    const placeId = $selected.value;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({placeId: placeId}, (results, status) => {
      if (
        status === window.google.maps.GeocoderStatus.OK &&
        results.length > 0
      ) {
        dispatch('select', results[0]);
      } else {
        dispatch('select', null);
      }
    });
  }
</script>

<BaseInput
  {...$input}
  action={input}
  {...$$restProps}
  {id}
  class={addressInputTvSlots.addressInputWrapper()}
  {inputTestId}
  {labelTestId}
  bind:ref={inputElement}
  on:blur
  on:click
  bind:value
  {invalid}
  {floating}
  {placeholder}
  {disabled}
  {autocomplete}
  {size}
  {style}
>
  <Icon
    class={addressInputTvSlots.leadingIcon()}
    density="compact"
    name="location_on"
    slot="prefix"
    size={iconSize}
  />
</BaseInput>

{#if $open && placePredictions.length > 0}
  <ul
    class={cn(menuTvSlots.base(), addressInputTvSlots.options())}
    use:melt={$menu}
  >
    {#each placePredictions as { placeId, description }}
      <li
        class={cn(
          menuItemDefaultTvSlots.base(),
          addressInputTvSlots.option(),
          $highlighted?.value === placeId
            ? 'bg-[--menu-item-default-slots-base-hover]'
            : ''
        )}
        use:melt={$option({value: placeId, label: description})}
      >
        {description}
      </li>
    {/each}
  </ul>
{/if}
