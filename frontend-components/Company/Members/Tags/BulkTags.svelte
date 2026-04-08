<script lang="ts">
  import RoundedCheckmark from 'Components/Common/icons/RoundedCheckmark.svelte';
  import Tag from 'Components/Common/Tag/Tag.svelte';
  import {bulkMemberTagsStore} from 'Store/engage/issuer/MemberTagsStore';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';

  let tagsString: string = '';

  const addTags = (tags: string): void => {
    bulkMemberTagsStore.addTags(tags);
    tagsString = '';
  };

  const deleteTag = (tag: string): void => {
    bulkMemberTagsStore.deleteTag(tag);
  };

  const handleKeyPressed = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      addTags(tagsString);
    }
  };
</script>

<div class="bulk-tags" data-testid="bulk-tags">
  <div class="tags-header">
    <p class="title">Bulk Tag</p>
    <p class="info" data-testid="bulk-info">
      Add tags to all the
      <span>{$membersFilterStore.length}</span>
      members selected.
    </p>
  </div>
  <div class="tags-container">
    {#each $bulkMemberTagsStore as tag}
      <Tag {tag} on:delete={() => deleteTag(tag)} />
    {/each}
  </div>
  <div class="add-tag-container">
    <input
      bind:value={tagsString}
      type="text"
      placeholder="Add bulk Tag"
      on:keypress={evt => handleKeyPressed(evt)}
      data-testid="tags-input"
    />
    <button
      type="button"
      class="btn add-tag-button"
      on:click={() => addTags(tagsString)}
      data-testid="add-tag-button"
    >
      <RoundedCheckmark />
    </button>
  </div>
  <span class="info-text">You can enter multiple tags seperated by ; or ,</span>
</div>

<style lang="postcss">
  .tags-header {
    display: flex;
    flex-direction: column;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;

    & .title {
      color: #344054;
      margin-bottom: 0.25rem;
    }

    & .info {
      margin-bottom: 0;
      color: #667085;

      & span {
        color: #344054;
        font-weight: 600;
      }
    }
  }

  .tags-container {
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 0.625rem 0.875rem;
    border: 0.065rem solid #d0d5dd;
    border-radius: 0.25rem;
    min-height: 4.875rem;
    margin: 0.375rem 0;
  }

  .add-tag-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.625rem 0.875rem;
    border: 0.065rem solid #d0d5dd;
    border-radius: 0.25rem;
    margin-bottom: 0.375rem;

    & input {
      font-weight: 400;
      font-size: 1rem;
      line-height: 1.5rem;
      color: #667085;
      border: none;
      width: 90%;

      &:focus {
        outline: none;
      }
    }
  }

  .add-tag-button {
    padding: 0;
  }

  .info-text {
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
  }
</style>
