<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';

  export let text = '';
  export let description = '';
  export let isShort = false;
</script>

<div class={`label-container ${isShort ? 'short' : ''}`}>
  <div class="label" class:new-style={$newStyleStore}>{text}</div>
  <p class:new-style={$newStyleStore}>{description}</p>
</div>

<style lang="postcss">
  .label-container {
    &.short {
      width: 60%;
    }

    & > * + * {
      margin-top: 4px;
    }
  }

  .label {
    color: #262626;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */

    &.new-style {
      color: #1d2939;
    }
  }

  p {
    color: #595959;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;

    &.new-style {
      color: #667085;
      margin-top: 0;
    }
  }
</style>
