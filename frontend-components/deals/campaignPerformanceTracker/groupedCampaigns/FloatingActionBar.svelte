<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';

  export let show: boolean = false;
  export let selectedRowIds: number[] = [];
  export let selectedTestCategories: string[] = [];
  export let isArchivedView: boolean = false;

  const dispatch = createEventDispatcher();

  // Compute disabled states based on selection and view context
  $: disableCreateAsGroup =
    selectedTestCategories.length !== 1 || isArchivedView;
  $: isMoveButtonDisabled =
    selectedTestCategories.length !== 1 || isArchivedView;
  $: isRemoveButtonDisabled = isArchivedView;
  $: isCompareButtonDisabled = selectedRowIds.length < 1;
</script>

{#if show}
  <FloatingFormActions>
    <Button
      style="filled"
      leadingIcon="add"
      label="Create Group"
      on:click={() => dispatch('createGroup')}
      disabled={disableCreateAsGroup}
    />
    <Button
      style="tonal"
      leadingIcon="move_group"
      label="Move"
      on:click={() => dispatch('moveToGroup')}
      data-testid="floating-move-button"
      disabled={isMoveButtonDisabled}
    />
    <Button
      style="tonal"
      leadingIcon="delete"
      label="Remove"
      on:click={() => dispatch('remove')}
      disabled={isRemoveButtonDisabled}
    />
    <Button
      style="tonal"
      leadingIcon="compare"
      label="Compare"
      on:click={() => dispatch('compare')}
      data-testid="floating-compare-button"
      disabled={isCompareButtonDisabled}
    />
  </FloatingFormActions>
{/if}
