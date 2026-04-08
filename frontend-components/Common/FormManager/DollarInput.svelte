<script lang="ts">
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import type {FactoryOpts} from 'imask';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';

  export let value: string;
  export let showError: boolean = false;
  export let placeholder: string = '';
  export let name: string = '';
  export let currency: string = 'USD';
  export let unmask: boolean = true;
  export let dollarInput: boolean = true;
  export let iMaskOptions: FactoryOpts = {};
</script>

<div class="dollar-input-wrapper" data-testId={`${name}-input`}>
  <span class="input-side-section" data-testId={`${name}-currency`}>
    {currency}
  </span>
  <div class="masked-input-section" data-testId="masked-input-component">
    <MaskedInput
      id={$$props.id}
      {unmask}
      {iMaskOptions}
      class={`input ${$$props.class} ${showError ? 'field-danger' : ''}`}
      containerClass="center"
      type="text"
      {name}
      {dollarInput}
      {placeholder}
      on:input
      on:blur
      bind:value
      validationMessage={false}
    />
  </div>
</div>

<ValidationMessage {name} />

<style lang="scss">
  .dollar-input-wrapper {
    display: flex;
    height: 2.75rem;
    background: #fff;
    color: #101828;
    border: 1px solid #d0d5dd;
    border-radius: 0.25rem 0.25rem 0.25rem 0.25rem;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

    .input-side-section {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 4.68rem;
      background: #f9fafb;
      border-radius: 0.25rem 0 0 0.25rem;
    }

    .masked-input-section {
      width: -webkit-fill-available;
      border: unset !important;
      border-radius: 0 0.25rem 0.25rem 0 !important;
      height: 42px !important;
    }
  }
</style>
