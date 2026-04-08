<script lang="ts" context="module">
  export const State: {[key: string]: string} = {
    Default: 'default',
    Active: 'active',
    Disabled: 'disabled',
  };
</script>

<script lang="ts">
  export let title: string;
  export let state: string = State.Default;

  import CheckIcon from 'Components/dashboard/icons/CheckIcon.svelte';

  const active = state === State.Active;
  const disabled = state === State.Disabled;
</script>

<div class="state-box" class:active class:disabled>
  {#if active}
    <div class="info">
      <CheckIcon />
    </div>
  {/if}
  {#if disabled}
    <div class="info">N/A</div>
  {/if}
  <div class="icon">
    <slot />
  </div>
  <div class="title">
    {title}
  </div>
</div>

<style>
  .state-box {
    display: flex;
    position: relative;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 6rem;

    color: #8c8b89;
    background-color: #f0f0f0;

    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
  }

  .title {
    font-size: 0.75rem;
  }

  .active {
    background-color: #ffffff;
    color: #152536;
    border: 1px solid #f0f0f0;

    box-shadow: 0px 0px 5px rgba(99, 131, 162, 0.15);
  }

  .disabled {
    opacity: 0.5;
  }

  .icon :global(svg) {
    fill: #8c8b89;
  }

  .active .icon :global(svg) {
    fill: #2e9990;
  }

  .info {
    position: absolute;
    top: 0.1rem;
    right: 0.3rem;
  }

  .disabled .info {
    font-size: 12px;
    top: 0.3rem;
  }

  .info :global(svg) {
    fill: #2e9990;
    width: 1.1rem;
  }

  @media (max-width: 1200px) {
    .state-box {
      display: none;
    }
  }
</style>
