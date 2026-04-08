<script lang="ts">
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let name: string = '';
  export let label: string = '';
  export let checked: boolean = false;
  export let tooltipInfo: string = '';
  export let disabled: boolean = false;
</script>

<div class="toggle-container">
  <label class="switch">
    <input
      type="checkbox"
      id={name}
      {name}
      bind:checked
      data-testid="{name}-toggle-switch"
      {disabled}
    />
    <span class="slider round" />
  </label>
  <div style="font-weight: bold;">
    {label}
  </div>
  {#if tooltipInfo}
    <Tooltip tooltipText={tooltipInfo}>
      <span class="ml-1">
        <i class="fas fa-info-circle" />
      </span>
    </Tooltip>
  {/if}
</div>

<style>
  .toggle-container {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .switch {
    position: relative;
    display: inline-block;
    width: 2rem;
    height: 1.1rem;
    margin-bottom: 0 !important;
  }

  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  .slider:before {
    position: absolute;
    content: '';
    height: 0.9rem;
    width: 0.9rem;
    left: 0.125rem;
    bottom: 0.11rem;
    background-color: white;
    -webkit-transition: 0.4s;
    transition: 0.4s;
  }

  input:checked + .slider {
    background-color: var(--primary);
  }

  input:checked + .slider:before {
    -webkit-transform: translateX(0.85rem);
    -ms-transform: translateX(0.85rem);
    transform: translateX(0.85rem);
  }

  /* Rounded sliders */
  .slider.round {
    border-radius: 2rem;
  }

  .slider.round:before {
    border-radius: 50%;
  }
</style>
