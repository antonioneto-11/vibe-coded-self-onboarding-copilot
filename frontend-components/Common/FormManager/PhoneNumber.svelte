<!--
  @component PhoneNumber.svelte
  @deprecated Use PhoneInput.svelte from application/app/frontend/Catalyst/components/PhoneInput/PhoneInput.svelte
  @todo Remove this component after a/b test is complete
-->

<script lang="ts">
  import {onMount, tick, createEventDispatcher} from 'svelte';
  import {createField} from 'felte';
  import {AsYouType, isValidPhoneNumber} from 'libphonenumber-js/max';
  import type {CountryCode} from 'libphonenumber-js';
  import type {Plugin} from 'intl-tel-input';
  import 'intl-tel-input/build/js/utils.js';

  import {formatNational} from 'Utility/formatters/phone';
  import {phoneInput} from 'Utility/phone/intlTelInput';
  import Input from 'Components/Common/FormManager/Input.svelte';

  const dispatch = createEventDispatcher();

  export let name: string = '';
  export let value: string = '';
  export let label: string = '';
  export let placeholder: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let newLayout: boolean = false;
  export let isFocused: boolean = false;
  export let autocomplete: string = 'tel';
  export let containerClass: string = 'form-group';
  export let labelClass: string = '';
  export let readonly: boolean = false;
  export let initialCountry: string = 'US';
  export let displayValue: string = '';

  let inputElement: HTMLInputElement = null;
  let hiddenInput: HTMLInputElement = null;

  let iti: Plugin;

  $: visibleInputName = `${name}-visible`;
  const {field, onChange, onBlur} = createField(name);

  const formatInput = (value: string) => {
    return new AsYouType(
      (iti.getSelectedCountryData().iso2?.toUpperCase() || 'US') as CountryCode
    ).input(value);
  };

  onMount(() => {
    if (inputElement) {
      iti = phoneInput(inputElement, {
        preferredCountries: ['us', 'ca', 'gb'],
        initialCountry: initialCountry,
        fixDropdownWidth: false,
        countrySearch: false,
        useFullscreenPopup: false,
        formatAsYouType: false,
        showSelectedDialCode: true,
      });

      iti.setNumber(value || '');

      if (!value) return;

      // this parses & formats the first phone in a string (ie "4167388376 home" -> (416) 738-8376)
      displayValue = formatInput(value);
      iti.setNumber(displayValue);

      value = iti.getNumber();

      // force validation to run if mounted with a value that couldn't be parsed into a valid number
      if (!isValidPhoneNumber(value)) {
        tick().then(() => dispatchChange());
      } else {
        displayValue = formatNational(value, {nationalPrefix: false});
      }
    }
  });

  const updateValue = () => {
    displayValue = formatInput(inputElement.value);
    iti.setNumber(displayValue); // drops characters after phone #
    value = iti.getNumber(); // update the value of the hidden input field with E.164 format

    // trigger input event on hidden input with E.164 format for validation
    tick().then(() => dispatchChange());
  };

  const onBlurInput = () => {
    updateValue();
    hiddenInput.dispatchEvent(new Event('blur'));
  };

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      updateValue();
    }
  };

  const dispatchChange = (): void => {
    hiddenInput?.dispatchEvent(new Event('change'));
  };

  const onInput = () => {
    const number = formatInput(inputElement.value);
    iti.setNumber(number);

    dispatch('input', {value: iti.getNumber()});
  };
</script>

<div class="phone-input" data-testid="phone-input">
  <Input
    id={visibleInputName}
    {name}
    type="tel"
    {containerClass}
    {label}
    {labelClass}
    {newLayout}
    {isFocused}
  >
    <div slot="input" class:newLayout>
      <input
        bind:this={hiddenInput}
        use:field
        on:blur={onBlur}
        on:change={() => onChange(value)}
        id={name}
        {name}
        hidden
        {value}
        data-testid="input-{name}"
        {disabled}
      />
      <input
        id={visibleInputName}
        bind:this={inputElement}
        value={displayValue}
        class={`form-control ${$$props.class}`}
        class:is-focused={isFocused}
        {placeholder}
        {required}
        {disabled}
        data-testid="phone-input-{name}"
        {autocomplete}
        {readonly}
        type="tel"
        on:change={updateValue}
        on:blur={onBlurInput}
        on:keydown={onKeydown}
        on:input={onInput}
      />
    </div>
  </Input>
</div>

<style lang="postcss">
  .phone-input {
    position: relative;

    & :global(.iti) {
      width: 100%;
    }
  }

  .newLayout {
    & input {
      box-sizing: border-box;
      height: 2.75rem;
      background: #ffffff;
      border: 0.065rem solid #d0d5dd;
      box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
    }
  }
</style>
