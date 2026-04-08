<script lang="ts">
  export let name: string = '';
  export let label: string = '';
  export let isChecked: boolean = false;
  export let disabled: boolean = false;

  $: klass = $$restProps.class;
  $: style = $$restProps.style;
</script>

<label class="checkbox-container {klass}" {style} class:disabled>
  <input
    id={name}
    {name}
    type="checkbox"
    bind:checked={isChecked}
    data-testid={name}
    {disabled}
  />
  <span class="checkmark" />
  {label}
</label>

<style lang="postcss">
  .checkbox-container {
    display: flex;
    align-items: center;
    position: relative;
    padding-left: 1.45rem;
    padding-top: 0.065rem;
    margin-bottom: 0.5rem;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;

    /* Hide the browser's default checkbox */
    & input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
      left: 0.315rem;
      top: 0.315rem;
    }
  }

  /* Custom checkbox */
  .checkmark {
    position: absolute;
    top: 0.15rem;
    left: 0;
    height: 1rem;
    width: 1rem;
    background-color: #ffffff;
    border: 0.065rem solid #d0d5dd;
    border-radius: 0.25rem;
  }

  /* When the checkbox is checked, add a green background */
  .checkbox-container input:checked ~ .checkmark {
    background-color: #eaf5f4;
    border: 0.065rem solid var(--palettes-brand-color-500, #2e9990);
  }

  /* Create the checkmark/indicator (hidden when not checked) */
  .checkmark:after {
    content: '';
    position: absolute;
    display: none;
  }

  /* Show the checkmark when checked */
  .checkbox-container input:checked ~ .checkmark:after {
    display: block;
  }

  /* Checkmark/indicator styles */
  .checkbox-container .checkmark:after {
    left: 0.275rem;
    top: 0.08rem;
    width: 0.375rem;
    height: 0.625rem;
    border: solid var(--palettes-brand-color-500, #2e9990);
    border-radius: 0.065rem;
    border-width: 0 0.125rem 0.125rem 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  .disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>
