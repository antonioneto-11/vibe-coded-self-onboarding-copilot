<script lang="ts">
  export let label: string;
  export let disabled: boolean = false;
</script>

<button
  type="button"
  class="button"
  data-testid="h-bar-action-button"
  {disabled}
>
  <span class="label">
    {label}
  </span>
</button>

<style lang="scss">
  .button {
    text-align: center;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #29a197;
    border-radius: 9999px;
    padding: 0.5rem 1rem;
    background-color: #fff;
    outline: none;
    border: none;

    &:hover {
      background-color: #f3faf9;
    }

    &:active {
      background-color: #e2f4f1;
    }
  }

  .label {
    font-weight: 400;
    font-size: 0.75rem;
    line-height: 1rem;
  }
</style>
