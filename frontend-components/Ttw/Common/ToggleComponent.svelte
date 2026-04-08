<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import {createEventDispatcher} from 'svelte';

  export let name: string = '';
  export let title: string = '';
  export let subText: string = '';
  export let showBorder: boolean = false;
  export let isChecked: boolean = true;
  export let action: string = null;

  const dispatch = createEventDispatcher();

  const handleToggle = (): void => {
    dispatch('toggle', {name, isChecked});
  };

  const handleAction = (): void => {
    dispatch('action', {name});
  };
</script>

<div
  class="toggle-container"
  class:show-border={showBorder}
  data-testId={`${name}-toggle-component`}
>
  <div class="toggle-content-container">
    <Switch
      {name}
      bind:checked={isChecked}
      on:change={handleToggle}
      {...$$restProps}
    />
    <div>
      <h4 class="title">{title}</h4>
      <p class="sub-text">{subText}</p>
    </div>
  </div>
  {#if !!action}
    <div class="action-button-container">
      <Button
        label={action}
        style="outlined"
        on:click={handleAction}
        data-testId="action-button-{name}"
      />
    </div>
  {/if}
</div>

<style lang="scss">
  .toggle-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;

    &.show-border {
      border-top: #eaecf0 solid 0.063rem;
    }

    & .title {
      color: #344054;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5rem;
    }

    & .sub-text {
      color: #475467;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.25rem;
    }
  }

  .toggle-content-container {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .action-button-container {
    display: flex;

    & :global(button) {
      flex-shrink: 0;
    }
  }
</style>
