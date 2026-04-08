<script lang="ts">
  import errors from 'Store/FormValidationStore';

  export let value: number = null;
  export let label: string = null;
  export let name: string = null;
  export let min: number = null;
  export let max: number = null;
  export let step: number = null;
  export let inputHandler: () => void = null;
</script>

<div class="form-group">
  {#if label}
    <label for={name} data-testid="label">{label}</label>
  {/if}

  <input
    id={name}
    {name}
    class="form-control"
    type="number"
    bind:value
    class:is-invalid={$errors?.[name]?.error}
    data-testid="input-{name}"
    on:input={inputHandler}
    {min}
    {max}
    {step}
  />

  <div class="invalid-feedback" data-testid="error-message">
    {$errors?.[name]?.fullErrorMessage}
  </div>
</div>
