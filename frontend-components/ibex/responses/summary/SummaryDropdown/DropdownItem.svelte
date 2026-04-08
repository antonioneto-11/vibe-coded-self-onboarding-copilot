<script lang="ts">
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let testId = 'summary-dropdown-item';
  export let dropdownItemContent = '';

  const onClicked = () => {
    dispatch('click');
  };
</script>

<div
  class="dropdown-item d-flex justify-content-start pl-3 summary-dropdown-item"
  data-testid={testId}
  use:accessibilityClick={onClicked}
>
  <slot /> <span class="ml-2 mr-5">{dropdownItemContent}</span>
</div>

<style lang="postcss">
  .summary-dropdown-item {
    cursor: pointer;
  }
</style>
