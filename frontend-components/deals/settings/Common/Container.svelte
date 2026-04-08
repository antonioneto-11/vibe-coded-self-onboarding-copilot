<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';

  export let noPadding = false;
  export let className = '';
</script>

<div
  class="content {className}"
  class:no-padding={noPadding}
  class:new-style={$newStyleStore}
  data-testid="container"
>
  <slot />
</div>

<style lang="postcss">
  .content {
    border: 1px solid #eaecf0;
    border-radius: 4px;
    box-shadow:
      0px 12px 16px -4px rgba(16, 24, 40, 0.08),
      0px 4px 6px -2px rgba(16, 24, 40, 0.03);
    padding: 1.5rem 2rem;

    & > :global(*) + :global(*) {
      border-top: 1px solid #eaecf0;
      margin-top: 1.25rem;
    }
  }

  .no-padding {
    padding: 0;
  }
</style>
