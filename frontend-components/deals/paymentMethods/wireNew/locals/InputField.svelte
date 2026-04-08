<script lang="ts">
  import {ValidationMessage} from '@felte/reporter-svelte';

  export let label: string = '';
  export let isEditable: boolean = true;
  export let value: string = '';
</script>

<div class="form-group">
  <label for={$$props.id} class={$$props.labelClass}>
    {label}
  </label>
  <input
    class={`form-control ${$$props.class}`}
    type="text"
    name={$$props.name}
    placeholder={$$props.placeholder}
    bind:value
    on:blur
    disabled={!isEditable}
    id={$$props.id ?? $$props.name}
    data-testid={`input-${$$props.name}`}
    autocomplete="off"
  />
  <ValidationMessage for={$$props.name} let:messages={message}>
    {#if message}
      <small class="text-danger" data-testid={`error-message-${$$props.id}`}>
        {message}
      </small>
    {/if}
  </ValidationMessage>
</div>
