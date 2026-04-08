<script lang="ts" context="module">
  export type ActionOptions = {
    action: string;
    actionDetail?: string;
    validItem?: boolean;
  };
</script>

<script lang="ts">
  import RightAngleArrow from 'Components/Common/icons/RightAngleArrow.svelte';

  export let options: ActionOptions = {action: ''};
</script>

<div
  class="row border rounded m-0 my-2 action-item"
  class:invalid={!options.validItem && options.validItem !== undefined}
  data-testid="action-item-button"
  on:click
  on:keydown
  role="button"
  tabindex="0"
>
  <div class="col">
    <slot>
      <div class="action">{options.action}</div>

      {#if options.actionDetail}
        <div class="action-details">{options.actionDetail}</div>
      {/if}
    </slot>
  </div>
  <div class="col-0 d-flex align-items-center"><RightAngleArrow /></div>
</div>

<style lang="postcss">
  .action-item {
    padding: 0.75rem 1rem 0.75rem 0rem;
    background-color: #ffffff;
    box-shadow: 0px 1px 2px 0px #1018280d;

    &:hover {
      background-color: rgb(251, 251, 251);
      cursor: pointer;
    }
  }

  .invalid {
    background-color: #dfdfdf61;

    &:hover {
      background-color: #dfdfdf61;
      cursor: default;
    }
  }
  .action {
    font-weight: 600;
    font-size: 1rem;
    line-height: 1.5rem;
    color: #101828;
  }

  .action-details {
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    overflow-wrap: anywhere;
  }
</style>
