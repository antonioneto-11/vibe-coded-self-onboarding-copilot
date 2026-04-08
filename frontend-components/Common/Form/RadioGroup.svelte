<script lang="ts">
  import {getContext} from 'svelte';
  import type {GetContextForm} from 'Types/event';

  export let name: string = '';
  export let label: string = '';
  export let group: string = '';
  export let items: Array<string | object> = [];
  export let labelField: string = '';
  export let valueField: string = '';
  export let disableIndexes: Array<number> = [];
  export let required: boolean = false;
  export let horizontal: boolean = false;

  const isObject = (): boolean => {
    return items[0] !== null && typeof items[0] === 'object';
  };

  const {errors, onChange} = getContext('form') as GetContextForm;
</script>

<div class="form-group" data-testid="radio-group-{name}">
  {#if label}
    <label for={name} class={$$props.labelClass}>{label}</label>
  {/if}
  <input type="hidden" {name} />

  <div class:form-group-horizontal={horizontal} data-testid="inputs-wrapper">
    {#each items as item, index}
      <div class="form-check mb-2">
        <input
          type="radio"
          value={isObject() ? item[valueField] : item}
          bind:group
          {name}
          id="{name}-radio-{index}"
          data-testid="{name}-radio-{index}"
          class={`form-check-input ${$$props.class}`}
          disabled={disableIndexes.includes(index)}
          on:change={() => onChange(name, group)}
          {required}
        />

        <label
          for="{name}-radio-{index}"
          class={`form-check-label ${$$props.inputLabelClass}`}
        >
          {isObject() ? item[labelField] : item}
        </label>
      </div>
    {/each}
  </div>

  <div class="text-danger" data-testid="error-message">
    {#if $errors?.[name]?.fullErrorMessage}
      <small>{$errors?.[name]?.fullErrorMessage}</small>
    {/if}
  </div>
</div>

<style lang="postcss">
  .form-group-horizontal {
    display: flex;
    gap: 1rem;
    flex-flow: wrap;
  }
</style>
