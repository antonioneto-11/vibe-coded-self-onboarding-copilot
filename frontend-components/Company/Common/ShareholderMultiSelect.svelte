<script lang="ts">
  import {onMount} from 'svelte';
  import {shareholdersStore} from 'Store/companiesStore';
  import type {Shareholder, ShareholdersTags} from 'Store/companiesStore';
  import MultiSelect from 'Components/Common/MultiSelect/MultiSelect.svelte';
  import type {
    CommunicationResources,
    CompanyCommunicationStore,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import {
    communication,
    selectedShareholder,
    selectedShareholderTags,
    shareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {truncateText} from 'Utility/commons/truncateText';
  import Spinner from 'Components/Common/Spinner.svelte';
  import TaggedShareholderSelect from 'Components/Company/Common/TaggedShareholderSelect.svelte';
  import ShareholderStatusSelect from 'Components/Company/Common/ShareholderStatusSelect.svelte';

  export let companyId: number;
  export let shareholders: Shareholder[] = [];
  export let selectName: string = 'shareholder_ids';
  export let companyResource: CompanyDocument | CommunicationResources = {};
  export let showShareholdersBar: boolean = true;
  export let setShareholders: Function;
  export let setTags: Function;
  export let updateShareholders: Function;
  export let updateTags: Function;
  export let enableSearchByStatus: boolean = false;
  export let shareableStore: CompanyCommunicationStore = null;
  export let preselectedShareholdersIds: number[] = [];

  const {
    shareholderIds = [],
    shareholders: companyShareholders = [],
    taggedCompanyCommunicationsAttributes = [],
  } = companyResource;

  let isLoading: boolean = true;
  let selectedValues: Array<string> = [];
  let validShareholder: boolean = false;
  let tags: ShareholdersTags[] = [];
  let displayableTags: ShareholdersTags[] = [];
  let selectedTags: Array<string> = [];
  let canRender: boolean = false;
  let inputValue: string = '';
  let shareholdersFiltered: Shareholder[] = [];

  $: {
    if (inputValue) {
      shareholdersFiltered = shareholders.filter(shareholder => {
        return (
          shareholder.email.toLowerCase().includes(inputValue.toLowerCase()) ||
          shareholder.fullName.toLowerCase().includes(inputValue.toLowerCase())
        );
      });
    } else {
      shareholdersFiltered = sliceShareholders(shareholders);
    }
  }

  const shareholderOptions = (shareholder: Shareholder) => {
    return `${truncateText(shareholder.fullName)}:${shareholder.email}`;
  };

  const sliceShareholders = (shareholders: Shareholder[]): Shareholder[] => {
    return shareholders.slice(0, 500);
  };

  const updateShareholderInfo = () => {
    isLoading = true;
    if (!showShareholdersBar && updateShareholders) {
      updateShareholders(selectedValues);
    }
    isLoading = false;
  };

  const handleAdd = (event: CustomEvent): void => {
    const id = parseInt(event.detail.item.value);

    shareholders = shareholders.filter(shareholder => shareholder.id !== id);
  };

  const handleRemove = (event: CustomEvent): void => {
    const [fullName, email] = event.detail.item.name.split(':');

    shareholders = [
      ...shareholders,
      {
        id: parseInt(event.detail.item.value),
        email: email,
        fullName: fullName,
      },
    ];
  };

  $: shareWithPresent = enableSearchByStatus && !!$shareableStore?.shareWith;

  onMount(async () => {
    isLoading = true;
    shareholders = await shareholdersStore.get(companyId);
    shareholdersStore.set(shareholders);
    tags = await shareholdersStore.getTags(companyId);
    shareholderTags.set(tags);

    if (preselectedShareholdersIds) {
      $selectedShareholder = shareholders
        .filter(shareholder =>
          preselectedShareholdersIds.includes(shareholder.id)
        )
        .map(item => {
          return {
            value: item.id.toString(),
            name: `${item.fullName}:${item.email}`,
          };
        });

      selectedValues = $selectedShareholder.map(item => item.value);
      $communication.shareholderIds = preselectedShareholdersIds.map(String);
    }

    shareholders = shareholders.filter(shareholder => {
      return !$selectedShareholder
        .map(item => parseInt(item.value))
        .includes(shareholder.id);
    });

    if (shareholderIds.length || companyShareholders.length) {
      showShareholdersBar = false;
      setShareholders();
    }

    if (taggedCompanyCommunicationsAttributes.length) {
      showShareholdersBar = false;
      setTags();
    }

    if (shareWithPresent || preselectedShareholdersIds?.length > 0) {
      showShareholdersBar = false;
    }

    if (
      Object.keys(companyResource).length !== 0 &&
      $selectedShareholderTags.length > 0
    ) {
      displayableTags = tags.filter(tag => {
        return !$selectedShareholderTags
          .map(item => item.value)
          .includes(tag.tagName);
      });
    } else {
      displayableTags = tags;
    }
    canRender = true;
    isLoading = false;
  });

  $: selectedValues && updateShareholderInfo();

  $: {
    isLoading = true;
    if (
      selectedValues.length === 0 &&
      selectedTags.length === 0 &&
      !shareWithPresent &&
      !showShareholdersBar
    ) {
      validShareholder = false;
    } else {
      validShareholder = true;
    }
    isLoading = false;
  }
</script>

<div>
  {#if isLoading}
    <div class="loading">
      <Spinner size={'sm'} />
    </div>
  {:else}
    <label>
      <input
        name="share_with_all"
        id="share_with_all"
        type="checkbox"
        bind:checked={showShareholdersBar}
        data-testid="share-with-all-checkbox"
      />
      Share with all
    </label>
    {#if !showShareholdersBar && canRender}
      <MultiSelect
        placeholder="Search members"
        {selectName}
        selectedOptions={$selectedShareholder}
        bind:values={selectedValues}
        bind:isLoading
        bind:inputValue
        splitContent={true}
        options={sliceShareholders(shareholdersFiltered).map(shareholder => {
          return {
            value: shareholder.id.toString(),
            name: shareholderOptions(shareholder),
          };
        })}
        on:add={handleAdd}
        on:remove={handleRemove}
      >
        {#each sliceShareholders(shareholders) as shareholder}
          <option value={shareholder.id}>
            {shareholderOptions(shareholder)}
          </option>
        {/each}
      </MultiSelect>
      {#if !validShareholder}
        <div class="invalid-shareholder">
          <small>At least one member is required</small>
        </div>
      {/if}
      <TaggedShareholderSelect
        bind:companyResource
        bind:tags
        bind:selectedTags
        bind:displayableTags
        {updateTags}
      />
      {#if enableSearchByStatus}
        <ShareholderStatusSelect {shareableStore} />
      {/if}
    {/if}
  {/if}
</div>

<style lang="postcss">
  .invalid-shareholder {
    color: #cc5c33;
    font-size: 0.8rem;
    line-height: 19.2px;
    margin-top: -1rem;
    margin-bottom: 0.5rem;
  }
</style>
