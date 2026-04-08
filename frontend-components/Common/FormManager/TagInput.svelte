<script lang="ts">
  import {ValidationMessage} from '@felte/reporter-svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import type {KeyboardEventHandler} from 'svelte/elements';
  import {createEventDispatcher} from 'svelte';

  export let id: string = '';
  export let values: Array<string> = [];
  export let selectName: string;
  export let placeholder: string = 'Add a tag';

  const dispatch = createEventDispatcher();

  let searchString: string = '';

  const removeTag = (code: string) => {
    values = values.filter(value => value !== code);
    handleValuesChange();
  };

  const handleInput: KeyboardEventHandler<HTMLInputElement> = e => {
    if (![';', ','].includes(e.key)) return;

    values = [...values, searchString];
    handleValuesChange();
    searchString = '';
    e.preventDefault();
  };

  const handleValuesChange = () => {
    dispatch('valuesChange');
  };

  $: showPlaceholder = values.length === 0;
</script>

<div class="select-container" data-testid="tag-selector">
  <div class="tags" class:placeholder={showPlaceholder}>
    {#each values as value}
      <div data-testid="tag" class="tag">
        <span>{value}</span>
        <div
          class="tag-remove"
          data-testid="tag-remove"
          use:accessibilityClick={() => removeTag(value)}
        >
          &times
        </div>
      </div>
    {/each}
    <div class="input-container">
      <input
        {id}
        class="select-input"
        autocomplete="off"
        data-testid="text-input"
        bind:value={searchString}
        on:keydown={handleInput}
        on:change
        placeholder={showPlaceholder ? placeholder : null}
      />
    </div>
  </div>

  <ValidationMessage for={selectName} let:messages={message}>
    {#if message}
      <div class="error-message">
        {message}
      </div>
    {/if}
  </ValidationMessage>
</div>

<style lang="postcss">
  .select-container {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    box-sizing: border-box;
    min-height: 2.75rem;
    background: transparent;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    justify-content: center;
  }

  .tags {
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    padding: 0.2rem 0.2rem;
  }

  .tag {
    display: flex;
    align-items: center;
    border-radius: 0.375rem;
    border: 1px solid #d0d5dd;
    color: #344054;
    cursor: pointer;
    padding: 0.1rem 0.5rem;
    font-size: 0.875rem;
    margin: 0.15rem;
  }

  .input-container {
    display: flex;
    align-items: center;
    padding: 0px;
    width: auto;
    flex: 1 1 2.25rem;
    min-width: 2.25rem;
    margin: 0.15rem;
  }

  .select-input {
    background: none;
    border: none;
    outline: none;
    width: 100%;
    display: block;
    resize: none;
    padding: 0px;
    color: #353331;

    &:focus,
    &:hover,
    &:active {
      outline: none;
      border: none;
      box-shadow: none;
    }
  }

  .placeholder {
    padding: 0 0.875rem;
  }

  .tag-remove {
    margin-left: 0.125rem;
    font-size: 1.15rem;
    line-height: 0.95rem;
    color: #98a2b3;
  }

  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }
</style>
