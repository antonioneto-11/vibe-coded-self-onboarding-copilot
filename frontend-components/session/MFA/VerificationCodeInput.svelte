<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import type {Writable} from 'svelte/store';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {verificationCode} from 'Store/session/MFA/authenticationStore';
  import {codeSchema} from 'Utility/session/verificationCodeValidation';

  export let isValid: boolean = false;

  const inputType = 'tel';
  const inputLength = 6;

  let setFormFields;
  let formEl: SvelteComponentTyped;
  let data: Writable<{
    codeInput0: string;
    codeInput1: string;
    codeInput2: string;
    codeInput3: string;
    codeInput4: string;
    codeInput5: string;
  }> = null;
  const inputs = Array.from({length: inputLength}) as HTMLInputElement[];
  const KEYBOARDS = {
    backspace: 8,
    arrowLeft: 37,
    arrowRight: 39,
  };

  const handleInput = e => {
    const input = e.target;
    const value = input.value.trim();

    // Handle mobile browser paste.
    // Having maxlength="1" on input field will not trigger paste event.
    const isPaste = value.length > 1;
    if (isPaste) {
      handlePaste({
        preventDefault: () => {},
        clipboardData: {
          getData: () => value,
        },
      });
      return;
    }

    const nextInput = input.nextElementSibling;
    if (nextInput && input.value) {
      nextInput.focus();
      if (nextInput.value) {
        nextInput.select();
      }
    }
  };

  const inputName = (index: number) => `codeInput${index}`;

  const handlePaste = e => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text');
    const pasteLength = paste.length;
    const inputsLength = inputs.length;

    for (let i = 0; i < pasteLength && i < inputsLength; i++) {
      const value = paste[i];
      inputs[i].value = value;
      data.update(data => {
        data[inputName(i)] = value;
        return data;
      });
    }

    // Focus on last input after pasting
    if (pasteLength === inputsLength) inputs[inputsLength - 1].focus();
  };

  const handleBackspace = e => {
    const input = e.target;

    if (input.value) {
      setFormFields(input.name, '');
      return;
    }

    if (!input.previousElementSibling) return;
    input.previousElementSibling.focus();
  };

  const handleArrowLeft = e => {
    const previousInput = e.target.previousElementSibling;
    if (!previousInput) return;
    previousInput.focus();
  };

  const handleArrowRight = e => {
    const nextInput = e.target.nextElementSibling;
    if (!nextInput) return;
    nextInput.focus();
  };

  const onFocus = e => {
    setTimeout(() => {
      e.target.select();
    }, 0);
  };

  const onKeyDown = e => {
    switch (e.keyCode) {
      case KEYBOARDS.backspace:
        handleBackspace(e);
        break;
      case KEYBOARDS.arrowLeft:
        handleArrowLeft(e);
        break;
      case KEYBOARDS.arrowRight:
        handleArrowRight(e);
        break;
    }
  };

  $: verificationCode.set(
    $data?.codeInput0 +
      $data?.codeInput1 +
      $data?.codeInput2 +
      $data?.codeInput3 +
      $data?.codeInput4 +
      $data?.codeInput5
  );
</script>

<Form
  bind:this={formEl}
  bind:valid={isValid}
  bind:setFormFields
  bind:dataStore={data}
  id="verification-code-input"
  schema={codeSchema}
>
  <slot name="title" />

  <div
    class="d-flex mb-3 input-container"
    on:paste={handlePaste}
    data-testid="input-container"
  >
    {#each inputs as input, i}
      <input
        class="form-control input-field"
        type={inputType}
        id={inputName(i)}
        name={inputName(i)}
        placeholder="0"
        bind:this={input}
        on:keydown={onKeyDown}
        on:focus={onFocus}
        on:input={handleInput}
        data-testid={inputName(i)}
      />
      {#if i === 2}
        -
      {/if}
    {/each}
  </div>
</Form>

<style lang="scss">
  .input-container {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    color: #d0d5dd !important;
    font-size: 2rem;
    font-style: normal;
    font-weight: 400;
    line-height: 3.75rem;

    @media only screen and (min-width: 768px) {
      font-size: 3rem;
    }
  }

  .input-field {
    color: #667085;
    height: 3rem;
    font-size: 1.3rem;
    font-weight: 400;
    line-height: 3.75rem;
    text-align: center;
    border-radius: 0.25rem;
    border: 1px solid #d0d5dd;

    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

    &::placeholder {
      color: #d0d5dd !important;
    }

    @media only screen and (min-width: 768px) {
      font-size: 2rem;
      font-weight: 500;
      height: 5rem;
    }
  }
</style>
