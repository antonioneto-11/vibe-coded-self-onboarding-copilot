<script lang="ts">
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {createEventDispatcher} from 'svelte';
  import {ValidationMessage} from '@felte/reporter-svelte';
  export let userSelected: string;
  export let name: string;
  export let options: Record<string, string>[];
  const dispatchEvent = createEventDispatcher();
</script>

{#each options as { label, value, description }}
  <label>
    <input
      bind:group={userSelected}
      type="radio"
      {name}
      {value}
      on:change={event => dispatchEvent('change', event.target)}
      data-testid="radio-group"
    />
    <span>{label}</span>
    {#if description}
      <Tooltip tooltipText={description} position={'top'} id="option-tooltip">
        <span class="icon" data-testid="option-icon"
          ><InfoCircle color="#98A2B3" height="15" width="15" /></span
        >
      </Tooltip>
    {/if}
  </label>
{/each}
<ValidationMessage for={name} let:messages={message}>
  {#if message}
    <div class="error-message" data-testid="error-message-{name}">
      {message}
    </div>
  {/if}
</ValidationMessage>

<style lang="scss">
  label {
    align-items: center;
    display: flex;
    margin: 0;
  }
  input {
    appearance: none;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    border-radius: 999999999rem;
    height: 1rem;
    width: 1rem;
    &:checked {
      background-color: #eaf5f4;
      background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='%232e9990' xmlns='http://www.w3.org/2000/svg'%3e%3ccircle cx='8' cy='8' r='3'/%3e%3c/svg%3e");
      border: 1px solid #2e9990;
    }
  }
  span {
    color: #344054;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.4285714;
    margin-left: 0.5rem;
  }
  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }

  .icon {
    width: 0.3rem;
    height: 0.3rem;
  }
</style>
