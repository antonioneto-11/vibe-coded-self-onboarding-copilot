<script lang="ts">
  /*
  Implements a work around to allow two way binding of value,
  workaround mentioned in this README https://github.com/uNmAnNeR/imaskjs/tree/master/packages/svelte-imask
  */
  import {onMount, onDestroy, tick, getContext} from 'svelte';
  import {imask} from '@imask/svelte';
  import IMask from 'imask';
  import type {FactoryOpts, InputMask} from 'imask';
  import type {FieldsSetter, Obj} from '@felte/common/dist/esm/types';

  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import type {GetContextForm} from 'Types/event';

  export let name: string = '';
  export let value: string | number = '';
  export let iMaskOptions: FactoryOpts = null;
  export let unmask: 'typed' | boolean = false;
  export let label: string = '';
  export let placeholder: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let isFocused: boolean = false;
  export let autocomplete: string = 'on';
  export let containerClass: string = 'form-group';
  export let labelClass: string = '';
  export let readonly: boolean = false;
  export let tooltipText: string = '';
  export let dollarInput: boolean = false;
  export let validationMessage: boolean = true;
  export let inputmode: 'numeric' | 'text' = 'numeric';
  export let inputElement: HTMLInputElement = null;

  let iMaskRef: InputMask<FactoryOpts> = null;

  const formManagerContext = getContext<{
    setFields: FieldsSetter<Obj, string>;
  }>('formManager');

  const getContextForm = getContext('form') as GetContextForm;
  const onInput = getContextForm?.onInput ?? (() => {});
  const onBlur = getContextForm?.onBlur ?? (() => {});

  $: {
    if (iMaskRef) {
      if (iMaskOptions) {
        iMaskRef.updateOptions(iMaskOptions);
      }
      writeValue(value);
      value = getValue();
      tick().then(() => {
        // when unmounting iMaskRef may have been destroyed after a tick
        if (iMaskRef) {
          value = getValue();
        }
      });
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getValue = (): any => {
    if (!iMaskRef) return;
    if (unmask === 'typed') return iMaskRef.typedValue;
    if (unmask) return iMaskRef.unmaskedValue;
    return iMaskRef.value;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setValue = (v: any): void => {
    if (!iMaskRef) return;
    v = v === null || v === undefined ? '' : v;
    if (unmask === 'typed') iMaskRef.typedValue = v;
    else if (unmask) iMaskRef.unmaskedValue = v;
    else iMaskRef.value = v;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const writeValue = (v: any): void => {
    if (
      getValue() !== v ||
      // handle cases like Number('') === 0,
      // for details see https://github.com/uNmAnNeR/imaskjs/issues/134
      (typeof v !== 'string' && value === '' && !iMaskRef.el.isActive)
    ) {
      setValue(v);
    }
  };

  const updateValueProp = (): void => {
    value = getValue();
    formManagerContext?.setFields(name, value, false);
  };

  onMount(() => {
    iMaskRef = IMask(inputElement, iMaskOptions);
    tick().then(() => {
      setValue(value);
      updateValueProp();
    });
  });

  onDestroy(() => {
    if (iMaskRef) iMaskRef.destroy();
    iMaskRef = undefined;
  });
</script>

<Input
  id={name}
  {name}
  type="text"
  {containerClass}
  {label}
  {labelClass}
  {validationMessage}
  {isFocused}
>
  <input
    type="text"
    id={name}
    {name}
    class={`form-control ${$$props.class}`}
    class:dollar-input={dollarInput}
    bind:this={inputElement}
    use:imask={iMaskRef}
    {value}
    on:accept={updateValueProp}
    on:accept
    on:complete
    on:input={onInput}
    on:blur={onBlur}
    on:input
    {placeholder}
    {required}
    {disabled}
    {autocomplete}
    {readonly}
    {inputmode}
    data-testid="input-{name}"
    slot="input"
  />

  <div class="tooltip-wrapper" slot="tooltip">
    {#if tooltipText}
      <Tooltip {tooltipText} position="left">
        <span class="ml-1">
          <HelpCircle />
        </span>
      </Tooltip>
    {/if}
  </div>
</Input>

<style lang="postcss">
  input {
    box-sizing: border-box;
    padding: 0.625rem 0.875rem;
    gap: 0.5rem;
    height: 2.75rem;
    background: #ffffff;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    flex: none;
    align-self: stretch;
    flex-grow: 0;

    &.dollar-input {
      border: unset;
      height: 42px;
      border-radius: 0 0.25rem 0.25rem 0;
    }
  }

  input:focus {
    box-sizing: border-box;
    height: 2.75rem;
    background: #ffffff;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;

    &.dollar-input {
      border: unset;
      height: 42px;
      border-radius: 0 0.25rem 0.25rem 0;
    }
  }

  .tooltip-wrapper {
    position: absolute;
    right: 0.5rem;
    top: 0.5rem;
  }
</style>
