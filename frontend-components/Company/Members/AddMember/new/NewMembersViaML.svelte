<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import Form from 'Components/Common/Form/Form.svelte';
  import {magicLinkStore} from 'Store/engage/issuer/ShareholdersStore';
  import {addTag, deleteTag} from 'Utility/companies/members/magicLinkTagging';

  export let disabled = false;

  disabled;

  let tags: string = '';
</script>

<div data-testid="new-members-via-ml">
  <div class="text-sm text-[#6b7280] mt-8 !mb-4">
    Use the link below to invite contacts.
  </div>
  <Form
    on:submit={async () => {
      await addTag(tags);

      tags = '';
    }}
  >
    <label
      class="text-sm text-[##344054] font-medium mb-1.5"
      for="create-tag-input"
    >
      Add tags (optional)
    </label>
    <div class="mb-1.5 flex">
      <input
        class="text-[#101828] placeholder:!text-[#60728e] text-base bg-white border rounded-r-none !border-[#d0d5dd] shadow-xs grow !rounded-l px-[0.875rem] py-[0.8125rem]"
        id="create-tag-input"
        data-testid="create-tag-input"
        placeholder="Add tags here"
        bind:value={tags}
      />
      <button
        disabled={!tags}
        class="btn btn-primary create-tag-button size-[3.25rem] rounded-l-none"
        type="submit"
        data-testid="create-tag-btn"
      >
        <i class="fas fa-fw fa-check" />
      </button>
    </div>
  </Form>
  <div class="!mb-4 flex gap-2">
    {#each $magicLinkStore.invitation.tags as tag}
      <div
        class="flex bg-[#D4EDEB] text-[#155551] font-bold h-[1.25rem] items-center gap-1 !p-1 !pl-2 rounded-full"
      >
        <div class="text-xs">{tag}</div>
        <button
          class="link-btn"
          on:click={() => deleteTag($magicLinkStore.invitation.id, tag)}
          data-testid={`remove-${tag}-btn`}
        >
          <i class="fas fa-fw fa-sm fa-times-circle" />
        </button>
      </div>
    {/each}
  </div>
  <label
    class="text-sm text-[##344054] font-medium mb-1.5"
    for="invitation-link"
  >
    Link
  </label>
  <div class="flex">
    <input
      class="text-[#101828] placeholder:!text-[#60728e] text-base bg-white border !border-[#d0d5dd] shadow-xs !rounded-l w-full px-[0.875rem] py-[0.8125rem]"
      id="invitation-link"
      readonly
      value={$magicLinkStore.magic_link_url}
      placeholder="www.untitledui.com/demo/placeholder"
    />
    <button
      class="rounded-r rounded-l-0 px-[1.125rem] py-2.5 flex items-center text-base text-[#257a73] font-medium !border-l-0 bg-[#d5ebe9] border border-[#d0d5dd] space-x-2"
      data-copy-input="true"
      data-placement="left"
      data-toggle="tooltip"
      data-value-target="invitation-link"
      type="button"
      data-original-title="Copy to clipboard"
    >
      <Icon name="content_copy" />
      <span>Copy</span>
    </button>
  </div>
</div>
