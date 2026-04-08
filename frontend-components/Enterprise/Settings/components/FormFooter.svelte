<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme} from 'Types/shared/Button';
  const dispatch = createEventDispatcher();
</script>

<footer class="d-flex justify-content-end">
  <Button
    colorScheme={ButtonColorScheme.GRAY}
    outlined
    type="button"
    on:click={() => {
      dispatch('reset');
    }}
  >
    Cancel
  </Button>
  <Button>Save</Button>
</footer>

<style lang="postcss">
  footer {
    padding-top: 20px;

    & > :global(*) + :global(*) {
      margin-left: 12px !important;
    }
  }
</style>
