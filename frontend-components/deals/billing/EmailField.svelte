<script lang="ts">
  export let label = '';
  export let name = '';
  export let value = '';
  export let required = false;
  export let error = '';
</script>

<div class="form-group">
  <label for={name} class="form-label">{label}</label>
  <input
    data-testid="email-field-{name}"
    type="email"
    {name}
    id={name}
    class="form-control"
    class:is-invalid={error}
    bind:value
    {required}
  />
  <div class="invalid-feedback">{error}</div>
</div>
