<script lang="ts">
  import {Label} from 'flowbite-svelte';
  import type {ShareholdersTags} from 'Store/companiesStore';
  import MultiSelect from 'Components/Common/MultiSelect/MultiSelect.svelte';
  import type {CommunicationResources} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import {selectedShareholderTags} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {TtwCampaign} from 'Types/Ttw/TtwTypes';

  export let companyResource:
    | CompanyDocument
    | CommunicationResources
    | TtwCampaign = {};
  export let tags: ShareholdersTags[] = [];
  export let displayableTags: ShareholdersTags[] = [];
  export let selectedTags: Array<string> = [];
  export let updateTags: Function;
  export let showLabel: boolean = false;
  export let labelText: string = '';
  export let placeholder: string = 'Search tags';

  const updateSelectedTags = () => {
    if (updateTags) {
      updateTags(selectedTags);
    }
  };

  const showShareholderTagsBar = () => {
    // When creating a news release/document
    if (Object.keys(companyResource).length === 0) {
      return true;
    }
    // when editing a news release/document it checks if there is tags to show
    return tags.length > 0;
  };

  $: selectedTags && updateSelectedTags();
</script>

<div>
  {#if showShareholderTagsBar()}
    <div class="tags-select-container">
      {#if showLabel}
        <Label
          for="multi-select"
          class="block mb-2"
          data-testId="add-by-tag-label"
        >
          {labelText}
        </Label>
      {/if}

      <MultiSelect
        {placeholder}
        selectedOptions={$selectedShareholderTags}
        selectName="shareholder-tags"
        bind:values={selectedTags}
        splitContent={true}
        selectId="shareholder-tags"
      >
        {#each displayableTags as tag}
          <option value={tag.tagName}>
            {tag.tagName}
          </option>
        {/each}
      </MultiSelect>
    </div>
  {/if}
</div>
