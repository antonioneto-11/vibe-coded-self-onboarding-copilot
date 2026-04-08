<script lang="ts">
  export let name = '';
  export let label = '';
  export let value = '';
  export let required = false;
  export let error = '';
</script>

<div class="form-group">
  <label for={name} data-testid="text-field-label">{label}</label>
  <input
    data-testid="text-field"
    type="text"
    class="form-control"
    class:is-invalid={error}
    {name}
    id={name}
    bind:value
    {required}
  />
  <div class="invalid-feedback" data-testid="error-message">
    {error}
  </div>
</div>
