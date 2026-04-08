<script lang="ts">
  export let label = '';
  export let name = '';
  export let value = '';
  export let maxlength = 0;
  export let required = false;
  export let error = '';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isNumber = (event: any) => {
    if (!/^[0-9]+$/.test(event.key)) return event.preventDefault();
  };
</script>

<div class="form-group">
  <label for={name} data-testid="number-field-label">{label}</label>
  <input
    data-testid="number-field"
    type="text"
    class="form-control"
    class:is-invalid={error}
    id={name}
    {name}
    bind:value
    on:keypress={isNumber}
    {maxlength}
    {required}
  />
  <div class="invalid-feedback" data-testid="error-message">
    {error}
  </div>
</div>
