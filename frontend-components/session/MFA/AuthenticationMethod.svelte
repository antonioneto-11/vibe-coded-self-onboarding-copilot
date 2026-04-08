<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';

  export let name: string = '';
  export let isEnabled: boolean = false;
  export let isPreferred: boolean = false;
</script>

<div
  class={`authentication-method-container ${isEnabled ? 'enabled' : ''}`}
  data-testId="authentication-method"
>
  {#if isEnabled}
    <div data-testId="method-info">
      <slot name="method-info" />
    </div>
  {:else}
    <div class="container-info">
      <div class="title-section">
        <h6 class="container-title">{name}</h6>
        {#if isPreferred}
          <Badge text="Preferred" inline />
        {/if}
      </div>
      <div data-testId="action-modal">
        <slot name="action-modal" />
      </div>
    </div>
  {/if}
</div>

<style lang="scss">
  .authentication-method-container {
    padding: 1.5rem 1rem;
    border: 1px solid #eaecf0;
    border-radius: 0.5rem;
    margin-bottom: 0.75rem;
  }

  .container-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .container-title {
    font-family: 'Avenir Next';
    color: #344054;
    font-weight: 500;
    line-height: 20px;
    margin-bottom: 0;
  }

  .enabled {
    border: 1px solid #abd6d3;
  }

  .title-section {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }
</style>
