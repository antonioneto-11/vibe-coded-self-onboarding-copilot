<script lang="ts">
  import InputValidationTooltip from 'Components/Common/InputValidationTooltip.svelte';
  import {signUpErrorsStore} from 'Store/SessionStore';
  import {onMount} from 'svelte';
  import CheckIcon from './icons/CheckIcon.svelte';
  import CrossIcon from './icons/CrossIcon.svelte';
  import EyeIcon from './icons/EyeIcon.svelte';
  import SessionIcon from './icons/SessionIcon.svelte';
  import SlashEyeIcon from './icons/SlashEyeIcon.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let id: string;
  export let name: string;
  export let placeholder: string;
  export let value: string;
  export let isValid: boolean;
  export let tooltipListener: boolean;
  export let type: string = 'text';
  export let icon: string = 'profile';
  export let required: boolean = true;
  export let showTooltip: boolean = true;

  export let onFocus: () => void;
  export let onBlur: () => void;

  let input: HTMLInputElement;
  let showPassword: boolean = false;
  let firstMount: boolean = true;

  onMount(() => {
    if (input) {
      input.type = type;
    }
  });

  $: if (firstMount && value) {
    firstMount = false;
  }

  $: if (type === 'password' && input) {
    input.type = showPassword ? 'text' : 'password';
  }

  const togglePassword = (): void => {
    showPassword = !showPassword;
  };
</script>

<div
  data-testid="input-container"
  class={`input-container ${
    !firstMount ? (isValid ? 'valid' : 'invalid') : ''
  }`}
>
  <SessionIcon {firstMount} name={icon} valid={isValid} />
  <input
    {id}
    bind:this={input}
    {name}
    {placeholder}
    bind:value
    on:focus={onFocus}
    on:blur={onBlur}
    on:keydown
    on:keyup
    {required}
    {...$$restProps}
    data-testid={`${name}-input`}
  />
  {#if type === 'password'}
    <div
      class="password-icon"
      use:accessibilityClick={togglePassword}
      aria-hidden="false"
    >
      {#if showPassword}
        <SlashEyeIcon />
      {:else}
        <EyeIcon />
      {/if}
    </div>
  {/if}
  {#if !firstMount && showTooltip}
    {#if isValid}
      <CheckIcon />
    {:else}
      <InputValidationTooltip
        tooltipText={$signUpErrorsStore[name].error}
        error={!isValid}
        bind:isFocused={tooltipListener}
        position="right"
      >
        <CrossIcon />
      </InputValidationTooltip>
    {/if}
  {/if}
</div>

<style lang="postcss">
  .input-container {
    position: relative;
    display: flex;
    align-items: center;
    border: 0.063rem solid #b6b2af;
    height: calc(1.5em + 1rem + 0.125rem);
    padding: 0.5rem 1rem;
    line-height: 1.5;
    border-radius: 0.3rem;
    width: 100%;
    color: #353331;
    margin-bottom: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    transition: border 0.3s ease;

    &.valid {
      border: 0.063rem solid #2e9990;
    }

    &.invalid {
      border: 0.063rem solid red;
    }

    & input {
      background-color: inherit;
      border: 0;
      margin-left: 0.4rem;
      transition: border 0.3s ease;
      width: 100%;

      &:focus {
        outline: none;
      }
    }

    & :global(.input-icon) {
      cursor: pointer;
      margin-right: 0.313rem;
    }
  }
</style>
