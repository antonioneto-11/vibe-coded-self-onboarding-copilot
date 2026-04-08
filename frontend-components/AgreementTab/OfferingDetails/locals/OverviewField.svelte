<script lang="ts">
  export let label = '';
  export let value = '';
</script>

<div class="outer-container">
  <div class="label">
    {label}
  </div>
  <div class="value">
    <slot name="value">
      {value}
    </slot>
  </div>
</div>

<style>
  .outer-container {
    display: flex;
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .label {
    color: #60728e;
    flex: 1;
    font-family: Inter, sans-serif;
    font-size: 0.875rem;
    line-height: 1.4285714;
  }

  .value {
    color: #354764;
    flex: 1;
    font-family: Inter, sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.4285714;
  }
</style>
