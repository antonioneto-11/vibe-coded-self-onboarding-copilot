<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';

  export let text = '';
  export let description = '';
</script>

<div
  data-testid="label"
  class:outer-container={$newStyleStore}
  class:new-style={$newStyleStore}
>
  <div class="text" class:new-style={$newStyleStore}>
    {text}
  </div>
  {#if description}
    <div
      class="description"
      data-testid="description"
      class:new-style={$newStyleStore}
    >
      {description}
    </div>
  {/if}
</div>

<style lang="postcss">
  .outer-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;
  }
  .text {
    color: #344054;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */

    &.new-style {
      all: unset;
      align-self: stretch;
      color: #1d2939;
      font-family: Inter;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.25rem; /* 142.857% */
    }
  }

  .description {
    color: #667085;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */

    &.new-style {
      all: unset;
      align-self: stretch;
      color: #667085;
      font-family: Inter;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 400;
      line-height: 1.25rem; /* 142.857% */
    }
  }
</style>
