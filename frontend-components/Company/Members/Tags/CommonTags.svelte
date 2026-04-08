<script lang="ts">
  import {onMount} from 'svelte';
  import Tag from 'Components/Common/Tag/Tag.svelte';
  import {
    commonMemberTags,
    bulkRemoveTagsStore,
  } from 'Store/engage/issuer/MemberTagsStore';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';

  const deleteTag = (tag: string): void => {
    bulkRemoveTagsStore.addToRemoveList(tag);
  };

  onMount(() => {
    bulkRemoveTagsStore.getCommonMemberTags(
      $membersFilterStore.map(member => member.id)
    );
  });
</script>

<div class="common-tags" data-testid="common-tags">
  <div class="common-header">
    <p class="title">Common Tags</p>
    <p class="info" data-testid="bulk-info">
      Common tags that are currently shared by all
      <span>{$membersFilterStore.length}</span>
      selected members. Bulk remove tags from all the selected members.
    </p>
  </div>
  <div class="common-tags-container">
    {#each $commonMemberTags as tag}
      <Tag {tag} on:delete={() => deleteTag(tag)} />
    {:else}
      <span class="notice" data-testid="no-tags-notice">
        There are no tags in common.
      </span>
    {/each}
  </div>
</div>

<style lang="postcss">
  .common-tags {
    margin-top: 1rem;
    border-top: 0.065rem solid #eaecf0;
    padding: 1rem 1.5rem;
    margin-left: -1.5rem;
    margin-right: -1.5rem;
  }

  .common-header {
    display: flex;
    flex-direction: column;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.375rem;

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

  .common-tags-container {
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    margin: 0.625rem 0;
  }
</style>
