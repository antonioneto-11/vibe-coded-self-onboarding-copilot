<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  export let options: Record<string, string>[];
  export let name: string = '';
  export let userSelected: string[];

  const dispatchEvent = createEventDispatcher();
</script>

{#each options as { label, value }}
  <label>
    <input
      type="checkbox"
      bind:group={userSelected}
      {value}
      {name}
      on:change={event => dispatchEvent('change', event.target)}
      data-testid="checkbox-group"
    />
    <span>{label}</span>
  </label>
{/each}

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
    border-radius: 4px;
    height: 1rem;
    width: 1rem;

    &:checked {
      background-color: #eaf5f4;
      background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='%232e9990' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");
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
</style>
