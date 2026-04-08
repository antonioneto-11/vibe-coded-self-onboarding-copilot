<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import CloseIcon from '../icons/CloseIcon.svelte';

  export let tag: string = '';

  const dispatch = createEventDispatcher();

  const handleDeleteTag = (): void => {
    dispatch('delete');
  };
</script>

<div class="tag" data-testid="member-tag-{tag}">
  {tag}
  <button
    type="button"
    class="delete-tag-button"
    on:click={handleDeleteTag}
    data-testid="close-tag-{tag}"
  >
    <CloseIcon />
  </button>
</div>

<style lang="postcss">
  .tag {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0.125rem 0.5rem 0.125rem 0.625rem;
    background: #eaf5f4;
    border-radius: 0.25rem;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #257a73;
    margin-right: 0.625rem;
    margin-bottom: 0.625rem;
  }

  .delete-tag-button {
    background: none;
    border: none;
    padding: 0;
    margin-bottom: 0.135rem;
    margin-left: 0.435rem;

    &:focus {
      outline: none;
    }
  }
</style>
